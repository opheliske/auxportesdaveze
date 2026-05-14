'use client'

import { useState, useEffect } from 'react'
import { Reservation, BlockedDates } from '@/lib/types'
import { buildDayMap, fmtDate, STATUS_CLS, STATUS_LABEL, getRoomIds } from '@/lib/utils'

const ROOMS = [
  { id: 'glycine',  label: 'Chambre Glycine' },
  { id: 'capucine', label: 'Chambre Capucine' },
  { id: 'iris',     label: 'Chambre Iris' },
]

interface Props {
  dateStr: string | null
  reservations: Reservation[]
  blocked: BlockedDates
  onClose: () => void
  onBlock: (dateStr: string, roomId: string, note: string) => Promise<void>
  onUnblock: (dateStr: string, roomId: string) => Promise<void>
}

export default function CalendarDayModal({ dateStr, reservations, blocked, onClose, onBlock, onUnblock }: Props) {
  const [blockNote, setBlockNote]   = useState('')
  const [blockingRoom, setBlockingRoom] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => { setBlockNote(''); setBlockingRoom(null) }, [dateStr])

  if (!dateStr) return null

  const dayMap  = buildDayMap(reservations, blocked)
  const dayData = dayMap[dateStr] || {}

  const handleBlock = async (roomId: string) => {
    await onBlock(dateStr, roomId, blockNote)
    setBlockingRoom(null)
    setBlockNote('')
  }

  return (
    <div className="fixed inset-0 bg-black/45 z-[500] flex items-center justify-center p-8"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="bg-white rounded-lg px-10 py-10 w-full max-w-[580px] relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 bg-none border-none text-[1.5rem] text-umber w-8 h-8 flex items-center justify-center rounded-full hover:bg-cream-2 cursor-pointer font-lato">×</button>

        <h2 className="font-cormorant text-[1.5rem] font-medium text-espresso mb-5">
          Gérer cette date
        </h2>
        <div className="font-cormorant text-[1.2rem] text-umber mb-5">{fmtDate(dateStr)}</div>

        {ROOMS.map(({ id, label }) => {
          const info = dayData[id]
          const isBlocking = blockingRoom === id

          return (
            <div key={id} className="flex items-start justify-between py-[.85rem] border-b border-linen last:border-b-0 gap-4 flex-wrap">
              <div className="flex-1">
                <div className="text-[.88rem] font-normal text-espresso">{label}</div>
                <div className="text-[.78rem] text-umber mt-[.1rem]">
                  {!info ? 'Libre' : info.status === 'blocked'
                    ? `Bloqué${info.name ? ` — ${info.name}` : ''}`
                    : <span className={`text-[.65rem] font-bold tracking-[.1em] uppercase px-[.7rem] py-[.3rem] rounded-[10px] ${STATUS_CLS[info.status]}`}>{STATUS_LABEL[info.status]} — {info.name}</span>
                  }
                </div>
              </div>

              {!info && !isBlocking && (
                <button
                  onClick={() => setBlockingRoom(id)}
                  className="px-[.9rem] py-[.4rem] rounded-sm text-[.7rem] tracking-[.1em] uppercase border border-linen bg-cream-2 text-umber transition-all hover:border-espresso hover:bg-espresso hover:text-white cursor-pointer font-lato"
                >
                  Bloquer
                </button>
              )}

              {!info && isBlocking && (
                <div className="flex items-center gap-2 w-full mt-2">
                  <input
                    type="text"
                    placeholder="Note (optionnel)"
                    value={blockNote}
                    onChange={e => setBlockNote(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleBlock(id) }}
                    autoFocus
                    className="flex-1 px-3 py-[.5rem] border border-linen rounded-sm text-[.82rem] text-espresso outline-none focus:border-blush-dark font-lato"
                  />
                  <button onClick={() => handleBlock(id)} className="px-3 py-[.5rem] bg-espresso text-white rounded-sm text-[.7rem] uppercase tracking-[.1em] cursor-pointer font-lato hover:bg-espresso/80">
                    OK
                  </button>
                  <button onClick={() => setBlockingRoom(null)} className="px-3 py-[.5rem] bg-cream-2 text-umber border border-linen rounded-sm text-[.7rem] uppercase tracking-[.1em] cursor-pointer font-lato">
                    Annuler
                  </button>
                </div>
              )}

              {info?.status === 'blocked' && (
                <button
                  onClick={() => onUnblock(dateStr, id)}
                  className="px-[.9rem] py-[.4rem] rounded-sm text-[.7rem] tracking-[.1em] uppercase border border-st-border-ref bg-st-refused-bg text-st-refused transition-all hover:bg-st-refused hover:text-white cursor-pointer font-lato"
                >
                  Débloquer
                </button>
              )}
            </div>
          )
        })}

        <div className="mt-6 pt-6 border-t border-linen flex justify-end">
          <button onClick={onClose} className="px-6 py-[.6rem] bg-cream-2 border border-linen text-umber rounded-sm text-[.75rem] tracking-[.1em] uppercase hover:bg-linen cursor-pointer font-lato">
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}
