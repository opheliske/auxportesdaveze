'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { resFromDB } from '@/lib/utils'
import {
  Reservation, Pricing, BlockedDates, Season, Rules, Page, Toast,
} from '@/lib/types'

import LoginOverlay        from './LoginOverlay'
import Sidebar             from './Sidebar'
import Topbar              from './Topbar'
import ToastContainer      from './Toast'
import Dashboard           from './pages/Dashboard'
import Demandes            from './pages/Demandes'
import Calendrier          from './pages/Calendrier'
import Tarifs              from './pages/Tarifs'
import ReservationModal    from './modals/ReservationModal'
import CalendarDayModal    from './modals/CalendarDayModal'

const DEFAULT_SEASONS: Season[] = [
  { id: 'low',  name: 'Basse saison',   dates: 'Nov — Mar',               modifier: 1.0 },
  { id: 'mid',  name: 'Moyenne saison', dates: 'Avr — Juin · Sep — Oct', modifier: 1.1 },
  { id: 'high', name: 'Haute saison',   dates: 'Juil — Août',             modifier: 1.25 },
]
const DEFAULT_RULES: Rules = { minNights: 2, checkin: '16:00', checkout: '11:00', taxStay: 1.50 }

export default function AdminApp() {
  const [authed, setAuthed]     = useState<boolean | null>(null)
  const [loading, setLoading]   = useState(false)
  const [page, setPage]         = useState<Page>('dashboard')

  const [reservations, setReservations] = useState<Reservation[]>([])
  const [pricing, setPricing]           = useState<Pricing>({ glycine:{weekday:70,weekend:80}, capucine:{weekday:80,weekend:95}, iris:{weekday:70,weekend:80} })
  const [blocked, setBlocked]           = useState<BlockedDates>({})
  const [seasons, setSeasons]           = useState<Season[]>(DEFAULT_SEASONS)
  const [rules, setRules]               = useState<Rules>(DEFAULT_RULES)

  const [resModalId, setResModalId]   = useState<string | null>(null)
  const [calDate, setCalDate]         = useState<string | null>(null)
  const [toasts, setToasts]           = useState<Toast[]>([])

  // Check session on mount
  useEffect(() => {
    const ok = typeof window !== 'undefined' && sessionStorage.getItem('apa_auth') === '1'
    setAuthed(ok)
  }, [])

  const showToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = Date.now().toString()
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    const [r, p, b, s] = await Promise.all([
      supabase.from('reservations').select('*').order('created_at', { ascending: false }),
      supabase.from('pricing').select('*'),
      supabase.from('blocked_dates').select('*'),
      supabase.from('settings').select('*'),
    ])
    if (!r.error) setReservations((r.data || []).map(resFromDB))
    if (!p.error) {
      const pr: Pricing = { glycine:{weekday:70,weekend:80}, capucine:{weekday:80,weekend:95}, iris:{weekday:70,weekend:80} }
      ;(p.data || []).forEach((row: { room_id: string; weekday: number; weekend: number }) => {
        pr[row.room_id] = { weekday: row.weekday, weekend: row.weekend }
      })
      setPricing(pr)
    }
    if (!b.error) {
      const bl: BlockedDates = {}
      ;(b.data || []).forEach((row: { date: string; room_id: string; note: string }) => {
        bl[`${row.date}|${row.room_id}`] = { type: 'blocked', note: row.note || '' }
      })
      setBlocked(bl)
    }
    if (!s.error && s.data) {
      const sr = s.data.find((x: { key: string }) => x.key === 'seasons')
      const rr = s.data.find((x: { key: string }) => x.key === 'rules')
      if (sr) setSeasons(sr.value)
      if (rr) setRules(rr.value)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (authed) loadAllData()
  }, [authed])

  const handleLogin = () => { setAuthed(true) }

  const handleLogout = () => {
    sessionStorage.removeItem('apa_auth')
    setAuthed(false)
  }

  const updateStatus = async (id: string, newStatus: Reservation['status']) => {
    const { error } = await supabase.from('reservations').update({ status: newStatus }).eq('id', id)
    if (error) { showToast('Erreur lors de la mise à jour.', 'error'); return }
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r))
    showToast(`Statut mis à jour : ${newStatus === 'confirmed' ? 'Confirmée' : newStatus === 'refused' ? 'Refusée' : newStatus === 'archived' ? 'Archivée' : 'En attente'}`, 'success')
  }

  const deleteRes = async (id: string) => {
    if (!confirm('Supprimer définitivement cette demande ?')) return
    const { error } = await supabase.from('reservations').delete().eq('id', id)
    if (error) { showToast('Erreur lors de la suppression.', 'error'); return }
    setReservations(prev => prev.filter(r => r.id !== id))
    showToast('Demande supprimée.', 'info')
  }

  const blockDate = async (dateStr: string, roomId: string, note: string) => {
    const { error } = await supabase.from('blocked_dates').insert({ date: dateStr, room_id: roomId, note })
    if (error) { showToast('Erreur lors du blocage.', 'error'); return }
    setBlocked(prev => ({ ...prev, [`${dateStr}|${roomId}`]: { type: 'blocked', note } }))
    showToast('Date bloquée.', 'success')
    setCalDate(null)
  }

  const unblockDate = async (dateStr: string, roomId: string) => {
    const { error } = await supabase.from('blocked_dates').delete().eq('date', dateStr).eq('room_id', roomId)
    if (error) { showToast('Erreur lors du déblocage.', 'error'); return }
    setBlocked(prev => { const n = { ...prev }; delete n[`${dateStr}|${roomId}`]; return n })
    showToast('Date débloquée.', 'success')
    setCalDate(null)
  }

  const savePricing = async (newPricing: Pricing, newSeasons: Season[], newRules: Rules) => {
    await Promise.all(Object.entries(newPricing).map(([roomId, v]) =>
      supabase.from('pricing').update({ weekday: v.weekday, weekend: v.weekend }).eq('room_id', roomId)
    ))
    await Promise.all([
      supabase.from('settings').upsert({ key: 'seasons', value: newSeasons }),
      supabase.from('settings').upsert({ key: 'rules',   value: newRules }),
    ])
    setPricing(newPricing)
    setSeasons(newSeasons)
    setRules(newRules)
    showToast('Tarifs & règles enregistrés.', 'success')
  }

  const pendingCount = reservations.filter(r => r.status === 'pending').length
  const selectedRes  = resModalId ? reservations.find(r => r.id === resModalId) ?? null : null

  const PAGE_LABELS: Record<Page, string> = {
    dashboard:  'Tableau de bord',
    demandes:   'Demandes',
    calendrier: 'Calendrier',
    tarifs:     'Tarifs & options',
  }

  if (authed === null) return null

  if (!authed) return <LoginOverlay onSuccess={handleLogin} />

  return (
    <div className="flex min-h-screen">
      <Sidebar
        currentPage={page}
        pendingCount={pendingCount}
        onNavigate={setPage}
        onLogout={handleLogout}
      />

      <div className="ml-[240px] flex-1 flex flex-col min-h-screen max-[980px]:ml-16">
        <Topbar pendingCount={pendingCount} />

        <main className="p-8 flex-1">
          {loading ? (
            <div className="flex items-center justify-center h-64 gap-4">
              <div className="w-9 h-9 border-[3px] border-linen border-t-blush-dark rounded-full animate-spin" />
              <div className="text-[.8rem] tracking-[.15em] text-umber">Chargement…</div>
            </div>
          ) : (
            <>
              <h1 className="font-cormorant text-[1.75rem] font-light text-espresso mb-6">
                {PAGE_LABELS[page]}
              </h1>

              {page === 'dashboard' && (
                <Dashboard
                  reservations={reservations}
                  pricing={pricing}
                  blocked={blocked}
                  onOpenRes={setResModalId}
                  onNavigate={() => setPage('demandes')}
                />
              )}
              {page === 'demandes' && (
                <Demandes
                  reservations={reservations}
                  onUpdateStatus={updateStatus}
                  onDelete={deleteRes}
                  onOpenRes={setResModalId}
                />
              )}
              {page === 'calendrier' && (
                <Calendrier
                  reservations={reservations}
                  blocked={blocked}
                  onDayClick={setCalDate}
                />
              )}
              {page === 'tarifs' && (
                <Tarifs
                  pricing={pricing}
                  seasons={seasons}
                  rules={rules}
                  onSave={savePricing}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Modals */}
      {resModalId && (
        <ReservationModal
          reservation={selectedRes}
          onClose={() => setResModalId(null)}
          onUpdateStatus={updateStatus}
          onDelete={deleteRes}
        />
      )}
      {calDate && (
        <CalendarDayModal
          dateStr={calDate}
          reservations={reservations}
          blocked={blocked}
          onClose={() => setCalDate(null)}
          onBlock={blockDate}
          onUnblock={unblockDate}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
