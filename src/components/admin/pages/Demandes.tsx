'use client'

import { useState } from 'react'
import { Reservation, Filter } from '@/lib/types'
import { STATUS_CLS, STATUS_LABEL, fmtDate, getRoomLabel, initial } from '@/lib/utils'

interface Props {
  reservations: Reservation[]
  onUpdateStatus: (id: string, status: Reservation['status']) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onOpenRes: (id: string) => void
}

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'pending',   label: 'En attente' },
  { key: 'confirmed', label: 'Confirmées' },
  { key: 'refused',   label: 'Refusées' },
  { key: 'archived',  label: 'Archivées' },
  { key: 'all',       label: 'Toutes' },
]

function ActionBtns({ r, onUpdateStatus, onDelete, onOpenRes }: {
  r: Reservation
  onUpdateStatus: (id: string, s: Reservation['status']) => void
  onDelete: (id: string) => void
  onOpenRes: (id: string) => void
}) {
  const btn = 'px-[.9rem] py-[.4rem] rounded-sm text-[.7rem] tracking-[.1em] uppercase border transition-all duration-150 cursor-pointer font-lato'

  switch (r.status) {
    case 'pending': return (
      <>
        <button className={`${btn} bg-cream-2 text-umber border-linen hover:bg-linen`} onClick={() => onOpenRes(r.id)}>Voir</button>
        <button className={`${btn} bg-st-confirmed-bg text-st-confirmed border-sage hover:bg-st-confirmed hover:text-white`} onClick={() => onUpdateStatus(r.id,'confirmed')}>✓ Accepter</button>
        <button className={`${btn} bg-st-refused-bg text-st-refused border-st-border-ref hover:bg-st-refused hover:text-white`} onClick={() => onUpdateStatus(r.id,'refused')}>✕ Refuser</button>
      </>
    )
    case 'confirmed': return (
      <>
        <button className={`${btn} bg-cream-2 text-umber border-linen hover:bg-linen`} onClick={() => onOpenRes(r.id)}>Voir</button>
        <button className={`${btn} bg-st-pending-bg text-st-pending-txt border-st-pending hover:bg-st-pending hover:text-[#3A2A00]`} onClick={() => onUpdateStatus(r.id,'pending')}>Remettre en attente</button>
        <button className={`${btn} bg-st-archived-bg text-st-archived border-st-border-arch hover:bg-st-archived hover:text-white`} onClick={() => onUpdateStatus(r.id,'archived')}>Archiver</button>
      </>
    )
    case 'refused': return (
      <>
        <button className={`${btn} bg-cream-2 text-umber border-linen hover:bg-linen`} onClick={() => onOpenRes(r.id)}>Voir</button>
        <button className={`${btn} bg-st-pending-bg text-st-pending-txt border-st-pending hover:bg-st-pending hover:text-[#3A2A00]`} onClick={() => onUpdateStatus(r.id,'pending')}>Reconsidérer</button>
        <button className={`${btn} bg-st-archived-bg text-st-archived border-st-border-arch hover:bg-st-archived hover:text-white`} onClick={() => onUpdateStatus(r.id,'archived')}>Archiver</button>
      </>
    )
    case 'archived': return (
      <>
        <button className={`${btn} bg-cream-2 text-umber border-linen hover:bg-linen`} onClick={() => onOpenRes(r.id)}>Voir</button>
        <button className={`${btn} bg-st-pending-bg text-st-pending-txt border-st-pending hover:bg-st-pending hover:text-[#3A2A00]`} onClick={() => onUpdateStatus(r.id,'pending')}>Restaurer</button>
        <button className={`${btn} bg-st-refused-bg text-st-refused border-st-border-ref hover:bg-st-refused hover:text-white`} onClick={() => onDelete(r.id)}>Supprimer</button>
      </>
    )
    default: return null
  }
}

export default function Demandes({ reservations, onUpdateStatus, onDelete, onOpenRes }: Props) {
  const [filter, setFilter] = useState<Filter>('pending')
  const [query, setQuery]   = useState('')

  const counts = { pending: 0, confirmed: 0, refused: 0, archived: 0, all: reservations.length }
  reservations.forEach(r => { counts[r.status]++ })

  let list = filter === 'all' ? reservations : reservations.filter(r => r.status === filter)
  if (query) {
    const q = query.toLowerCase()
    list = list.filter(r => [r.firstName, r.lastName, r.email, r.room, r.message].join(' ').toLowerCase().includes(q))
  }
  list = [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <div>
      {/* Filter bar */}
      <div className="flex items-center gap-[.6rem] mb-6 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`flex items-center gap-[.4rem] px-4 py-2 rounded-[20px] text-[.75rem] font-normal tracking-[.08em] border transition-all duration-150 cursor-pointer font-lato
              ${filter === f.key ? 'bg-blush-dark border-blush-dark text-white' : 'bg-white border-linen text-umber hover:bg-cream-2'}`}
          >
            {f.label}
            {counts[f.key] > 0 && (
              <span className="text-[.65rem] opacity-80">({counts[f.key]})</span>
            )}
          </button>
        ))}
        <input
          type="search"
          placeholder="Rechercher…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="ml-auto px-4 py-2 border border-linen rounded-[20px] text-[.82rem] font-light text-espresso outline-none bg-white w-[200px] focus:border-blush-dark transition-colors duration-200 font-lato"
        />
      </div>

      {/* Cards */}
      {list.length === 0 ? (
        <div className="text-center py-16 text-umber">
          <div className="text-[3rem] mb-4 opacity-30">✉</div>
          <p className="font-cormorant text-[1.2rem] italic">
            Aucune demande {filter !== 'all' ? 'dans cette catégorie' : ''}.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {list.map(r => (
            <div
              key={r.id}
              onClick={() => onOpenRes(r.id)}
              className="bg-white border border-linen rounded-[4px] px-6 py-6 grid gap-4 items-start cursor-pointer transition-shadow duration-200 hover:shadow-[0_4px_18px_rgba(62,49,42,.08)]"
              style={{ gridTemplateColumns: 'auto 1fr auto' }}
            >
              {/* Avatar */}
              <div className="w-11 h-11 rounded-full bg-blush-soft flex items-center justify-center font-cormorant text-[1.25rem] text-blush-dark flex-shrink-0">
                {initial(r.firstName, r.lastName)}
              </div>

              {/* Info */}
              <div>
                <div className="text-[.95rem] font-normal text-espresso mb-[.25rem] flex items-center gap-[.6rem] flex-wrap">
                  {r.firstName} {r.lastName}
                  <span className={`text-[.65rem] font-bold tracking-[.1em] uppercase px-[.7rem] py-[.3rem] rounded-[10px] ${STATUS_CLS[r.status]}`}>
                    {STATUS_LABEL[r.status]}
                  </span>
                </div>
                <div className="text-[.78rem] text-umber leading-[1.7]">
                  {r.email}{r.phone ? ` · ${r.phone}` : ''}<br />
                  Arrivée : <strong>{fmtDate(r.checkin)}</strong> · {r.nights} nuit{r.nights > 1 ? 's' : ''} · {r.guests} pers. · {getRoomLabel(r)}
                </div>
                {r.message && (
                  <div className="text-[.82rem] italic text-umber mt-2 border-l-2 border-blush-soft pl-3">
                    {r.message}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 items-end flex-shrink-0" onClick={e => e.stopPropagation()}>
                <ActionBtns r={r} onUpdateStatus={onUpdateStatus} onDelete={onDelete} onOpenRes={onOpenRes} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
