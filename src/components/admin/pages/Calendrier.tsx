'use client'

import { useState } from 'react'
import { Reservation, BlockedDates } from '@/lib/types'
import { buildDayMap } from '@/lib/utils'

const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
const ROOMS  = [
  { id: 'glycine',  label: 'Chambre Glycine' },
  { id: 'capucine', label: 'Chambre Capucine' },
  { id: 'iris',     label: 'Chambre Iris' },
]
const ROOM_IDS = ROOMS.map(r => r.id)

interface Props {
  reservations: Reservation[]
  blocked: BlockedDates
  onDayClick: (dateStr: string) => void
}

export default function Calendrier({ reservations, blocked, onDayClick }: Props) {
  const now = new Date()
  const [year, setYear]   = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [room, setRoom]   = useState('all')

  const changeMonth = (d: number) => {
    let m = month + d, y = year
    if (m > 11) { m = 0; y++ } else if (m < 0) { m = 11; y-- }
    setMonth(m); setYear(y)
  }

  const dayMap = buildDayMap(reservations, blocked)
  const today  = now.toISOString().split('T')[0]

  const firstDay    = new Date(year, month, 1).getDay()
  const startOffset = (firstDay + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevDays    = new Date(year, month, 0).getDate()

  type Cell = { day: number; inMonth: boolean; dateStr: string | null }
  const cells: Cell[] = []
  for (let i = startOffset - 1; i >= 0; i--) cells.push({ day: prevDays - i, inMonth: false, dateStr: null })
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
    cells.push({ day: d, inMonth: true, dateStr: ds })
  }
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - daysInMonth - startOffset + 1, inMonth: false, dateStr: null })

  const DOT_CLS: Record<string, string> = {
    'glycine-pending':   'bg-[#F5E6A3] border border-[#D4BE50]',
    'glycine-confirmed': 'bg-blush-soft border border-blush-dark',
    'capucine-pending':  'bg-[#F5E6A3] border border-[#D4BE50]',
    'capucine-confirmed':'bg-[#BFD4BC] border border-sage-dark',
    'iris-pending':      'bg-[#F5E6A3] border border-[#D4BE50]',
    'iris-confirmed':    'bg-blue-200 border border-blue-400',
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <button onClick={() => changeMonth(-1)} className="bg-white border border-linen rounded-sm px-[.9rem] py-2 text-base text-umber transition-colors hover:bg-cream-2">‹</button>
        <div className="font-cormorant text-[1.5rem] font-normal text-espresso min-w-[200px] text-center">
          {MONTHS[month]} {year}
        </div>
        <button onClick={() => changeMonth(1)} className="bg-white border border-linen rounded-sm px-[.9rem] py-2 text-base text-umber transition-colors hover:bg-cream-2">›</button>
        <button onClick={() => { setYear(now.getFullYear()); setMonth(now.getMonth()) }}
          className="bg-cream-2 border border-linen rounded-sm px-[.9rem] py-[.45rem] text-[.72rem] tracking-[.12em] uppercase text-umber transition-colors hover:bg-linen">
          Aujourd&apos;hui
        </button>
      </div>

      {/* Room tabs */}
      <div className="flex gap-2 mb-6">
        {[{ id: 'all', label: 'Vue globale' }, ...ROOMS].map(r => (
          <button key={r.id} onClick={() => setRoom(r.id)}
            className={`px-[1.1rem] py-2 rounded-[20px] text-[.75rem] font-normal border transition-all duration-150 cursor-pointer font-lato
              ${room === r.id ? 'bg-blush-dark border-blush-dark text-white' : 'bg-white border-linen text-umber hover:bg-cream-2'}`}>
            {r.label}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mb-4 flex-wrap">
        {[
          { label: 'Libre',     cls: 'bg-white border border-linen' },
          { label: 'En attente',cls: 'bg-[#F5E6A3] border border-[#D4BE50]' },
          { label: 'Réservé',   cls: 'bg-blush-soft border border-blush-dark' },
          { label: 'Bloqué',    cls: 'stripe-blocked-legend border border-[#CCC]' },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-[.4rem] text-[.72rem] text-umber">
            <div className={`w-3 h-3 rounded-[3px] flex-shrink-0 ${l.cls}`} />
            {l.label}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="bg-white border border-linen rounded-[4px] overflow-hidden">
        {/* Headers */}
        <div className="grid grid-cols-7 bg-cream-2 border-b border-linen">
          {['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(d => (
            <div key={d} className="px-[.6rem] py-[.6rem] text-center text-[.65rem] tracking-[.18em] uppercase text-umber font-bold">{d}</div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7">
          {cells.map((cell, i) => {
            if (!cell.inMonth) {
              return <div key={i} className="min-h-[80px] border-r border-b border-linen p-[.4rem] opacity-35 bg-cream-2 cursor-default">
                <div className="text-[.82rem] text-espresso w-6 h-6 flex items-center justify-center">{cell.day}</div>
              </div>
            }

            const ds = cell.dateStr!
            const dayData = dayMap[ds] || {}
            const isToday = ds === today
            const roomsToShow = room === 'all' ? ROOM_IDS : [room]
            const statuses = roomsToShow.map(r => dayData[r]?.status).filter(Boolean)

            let bgCls = ''
            if (statuses.length && statuses.includes('blocked') && statuses.every(s => s === 'blocked')) bgCls = 'stripe-blocked'
            else if (statuses.includes('pending'))   bgCls = 'bg-[#FEFAE8]'
            else if (statuses.includes('confirmed'))  bgCls = 'bg-[#FEF8F8]'

            return (
              <div key={i}
                onClick={() => onDayClick(ds)}
                className={`min-h-[80px] border-r border-b border-linen p-[.4rem] cursor-pointer transition-colors duration-150 hover:bg-cream ${bgCls}`}
              >
                <div className={`text-[.82rem] font-normal text-espresso w-6 h-6 flex items-center justify-center
                  ${isToday ? 'bg-blush-dark text-white rounded-full font-bold' : ''}`}>
                  {cell.day}
                </div>

                {room === 'all' ? (
                  <div className="flex gap-[2px] flex-wrap mt-1">
                    {ROOM_IDS.map(rid => {
                      const info = dayData[rid]
                      if (!info) return null
                      const dotKey = `${rid}-${info.status}`
                      const dotCls = info.status === 'blocked'
                        ? 'stripe-blocked-dot border border-[#CCC]'
                        : (DOT_CLS[dotKey] || 'bg-gray-200')
                      return (
                        <div key={rid} className={`w-2 h-2 rounded-[2px] ${dotCls}`}
                          title={`${rid.charAt(0).toUpperCase() + rid.slice(1)}: ${info.name}`} />
                      )
                    })}
                  </div>
                ) : (
                  dayData[room] && (
                    <div className="text-[.6rem] text-umber whitespace-nowrap overflow-hidden text-ellipsis mt-[.15rem] leading-[1.3]">
                      {dayData[room].name}
                    </div>
                  )
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
