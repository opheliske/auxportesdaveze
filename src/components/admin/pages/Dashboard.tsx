'use client'

import { Reservation, Pricing, BlockedDates } from '@/lib/types'
import { getRoomIds, STATUS_CLS, STATUS_LABEL, fmtDate, fmtShortDate, initial, getRoomLabel } from '@/lib/utils'

interface Props {
  reservations: Reservation[]
  pricing: Pricing
  blocked: BlockedDates
  onOpenRes: (id: string) => void
  onNavigate: (p: 'demandes') => void
}

function calcOccupancy(reservations: Reservation[]) {
  const now = new Date()
  const year = now.getFullYear(), month = now.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const slots = new Set<string>()
  reservations.filter(r => r.status === 'confirmed').forEach(res => {
    const ids = getRoomIds(res)
    const start = new Date(res.checkin + 'T12:00:00')
    for (let i = 0; i < res.nights; i++) {
      const d = new Date(start); d.setDate(d.getDate() + i)
      if (d.getFullYear() === year && d.getMonth() === month) {
        const key = d.toISOString().split('T')[0]
        ids.forEach(id => slots.add(key + '|' + id))
      }
    }
  })
  return Math.round((slots.size / (daysInMonth * 3)) * 100)
}

function calcRevenue(reservations: Reservation[], pricing: Pricing) {
  const now = new Date()
  const year = now.getFullYear(), month = now.getMonth()
  let total = 0
  reservations.filter(r => r.status === 'confirmed').forEach(res => {
    const d = new Date(res.checkin + 'T12:00:00')
    if (d.getFullYear() !== year || d.getMonth() !== month) return
    if (res.totalEstimate) { total += res.totalEstimate; return }
    const ids = getRoomIds(res)
    ids.forEach(id => {
      const p = pricing[id]
      if (p) total += p.weekday * res.nights
    })
  })
  return total
}

const KPI_COLORS = ['blush-dark', 'sage-dark', 'gold', 'blue-300']

export default function Dashboard({ reservations, pricing, onOpenRes, onNavigate }: Props) {
  const now = new Date()
  const year = now.getFullYear(), month = now.getMonth()
  const pending  = reservations.filter(r => r.status === 'pending').length
  const confirmed = reservations.filter(r => {
    const d = new Date(r.checkin + 'T12:00:00')
    return r.status === 'confirmed' && d.getFullYear() === year && d.getMonth() === month
  }).length
  const occupancy = calcOccupancy(reservations)
  const revenue   = calcRevenue(reservations, pricing)

  const kpis = [
    { label: 'Demandes en attente', value: pending,    sub: 'à traiter',                                   color: KPI_COLORS[0] },
    { label: 'Confirmées ce mois',  value: confirmed,  sub: `réservations confirmées en ${now.toLocaleDateString('fr-FR',{month:'long'})}`, color: KPI_COLORS[1] },
    { label: "Taux d'occupation",   value: `${occupancy}%`, sub: 'des nuitées ce mois (3 chambres)',       color: KPI_COLORS[2] },
    { label: 'Revenu estimé',       value: `${revenue}€`,   sub: 'réservations confirmées ce mois',       color: KPI_COLORS[3] },
  ]

  const recent = [...reservations].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 3)

  const todayStr = now.toISOString().split('T')[0]
  const upcoming = reservations
    .filter(r => r.status === 'confirmed' && r.checkin >= todayStr)
    .sort((a, b) => a.checkin.localeCompare(b.checkin))
    .slice(0, 4)

  const borderColors = ['border-t-blush-dark', 'border-t-sage-dark', 'border-t-gold', 'border-t-blue-300']

  return (
    <div>
      {/* KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {kpis.map((k, i) => (
          <div key={k.label} className={`bg-white border border-linen rounded-[4px] px-6 py-6 relative overflow-hidden border-t-[3px] ${borderColors[i]}`}>
            <div className="text-[.68rem] tracking-[.18em] uppercase text-umber mb-3">{k.label}</div>
            <div className="font-cormorant text-[2.5rem] font-normal text-espresso leading-none">{k.value}</div>
            <div className="text-[.72rem] text-umber mt-[.4rem]">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent */}
        <div className="bg-white border border-linen rounded-[4px]">
          <div className="px-6 py-5 border-b border-linen flex items-center justify-between">
            <div className="font-cormorant text-[1.1rem] font-medium text-espresso">Dernières demandes</div>
            <button className="text-[.7rem] tracking-[.12em] uppercase text-blush-dark bg-none border-none cursor-pointer hover:underline font-lato" onClick={() => onNavigate('demandes')}>
              Voir toutes →
            </button>
          </div>
          <div className="px-6 py-4">
            {recent.length === 0 ? (
              <p className="text-umber text-[.85rem] py-2">Aucune demande pour le moment.</p>
            ) : recent.map(r => (
              <div key={r.id} className="flex items-center gap-4 py-[.85rem] border-b border-linen last:border-b-0 cursor-pointer" onClick={() => onOpenRes(r.id)}>
                <div className="w-[38px] h-[38px] rounded-full bg-blush-soft flex items-center justify-center font-cormorant text-[1.1rem] text-blush-dark flex-shrink-0">
                  {initial(r.firstName, r.lastName)}
                </div>
                <div>
                  <div className="text-[.88rem] font-normal text-espresso">{r.firstName} {r.lastName}</div>
                  <div className="text-[.75rem] text-umber mt-[.1rem]">{getRoomLabel(r)} · {fmtShortDate(r.checkin)}</div>
                </div>
                <span className={`ml-auto flex-shrink-0 text-[.65rem] font-bold tracking-[.1em] uppercase px-[.7rem] py-[.3rem] rounded-[10px] ${STATUS_CLS[r.status]}`}>
                  {STATUS_LABEL[r.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Arrivals */}
        <div className="bg-white border border-linen rounded-[4px]">
          <div className="px-6 py-5 border-b border-linen">
            <div className="font-cormorant text-[1.1rem] font-medium text-espresso">Prochaines arrivées</div>
          </div>
          <div className="px-6 py-4">
            {upcoming.length === 0 ? (
              <p className="text-umber text-[.85rem] py-2">Aucune arrivée prochaine confirmée.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {upcoming.map(r => {
                  const d = new Date(r.checkin + 'T12:00:00')
                  return (
                    <div key={r.id} className="flex items-center gap-4 bg-cream border border-linen rounded-[4px] px-4 py-[.85rem]">
                      <div className="bg-blush-dark text-white rounded-[3px] px-[.6rem] py-[.4rem] text-center flex-shrink-0 min-w-[44px]">
                        <div className="font-cormorant text-[1.5rem] leading-none">{d.getDate()}</div>
                        <div className="text-[.6rem] tracking-[.15em] uppercase opacity-80">{d.toLocaleDateString('fr-FR',{month:'short'})}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[.88rem] font-normal text-espresso truncate">{r.firstName} {r.lastName}</div>
                        <div className="text-[.72rem] text-umber">{getRoomLabel(r)} · {r.nights} nuit{r.nights > 1 ? 's' : ''}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
