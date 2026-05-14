import { Reservation } from './types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function resFromDB(r: Record<string, any>): Reservation {
  return {
    id: r.id,
    status: r.status,
    createdAt: r.created_at,
    firstName: r.first_name,
    lastName: r.last_name,
    email: r.email,
    phone: r.phone || '',
    checkin: r.checkin,
    nights: r.nights,
    guests: r.guests,
    rooms: r.rooms || [],
    room: r.room || '',
    totalEstimate: r.total_estimate || 0,
    message: r.message || '',
  }
}

export function resToDB(r: Reservation) {
  return {
    id: r.id,
    status: r.status,
    created_at: r.createdAt,
    first_name: r.firstName,
    last_name: r.lastName,
    email: r.email,
    phone: r.phone || '',
    checkin: r.checkin,
    nights: r.nights,
    guests: r.guests,
    rooms: r.rooms || [],
    room: r.room,
    total_estimate: r.totalEstimate || 0,
    message: r.message || '',
  }
}

export function fmtDate(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function fmtShortDate(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

export function fmtDateTime(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export function initial(firstName: string, lastName: string): string {
  return ((firstName || '')[0] || (lastName || '')[0] || '?').toUpperCase()
}

export function getRoomIds(res: Reservation): string[] {
  if (Array.isArray(res.rooms) && res.rooms.length) return res.rooms.map(r => r.id).filter(Boolean)
  const id = getRoomIdFromStr(res.room)
  return id ? [id] : []
}

export function getRoomIdFromStr(s: string): string | null {
  const l = String(s).toLowerCase()
  if (l.includes('glycine'))  return 'glycine'
  if (l.includes('capucine')) return 'capucine'
  if (l.includes('iris'))     return 'iris'
  return null
}

export function getRoomLabel(res: Reservation): string {
  if (Array.isArray(res.rooms) && res.rooms.length) return res.rooms.map(r => r.label).join(', ')
  return res.room ? res.room.split('(')[0].trim() : '—'
}

export const STATUS_LABEL: Record<string, string> = {
  pending: 'En attente', confirmed: 'Confirmée', refused: 'Refusée', archived: 'Archivée',
}

export const STATUS_CLS: Record<string, string> = {
  pending:   'bg-st-pending-bg  text-st-pending-txt border border-st-pending',
  confirmed: 'bg-st-confirmed-bg text-st-confirmed  border border-sage',
  refused:   'bg-st-refused-bg  text-st-refused     border border-st-border-ref',
  archived:  'bg-st-archived-bg text-st-archived    border border-st-border-arch',
}

export function buildDayMap(
  reservations: Reservation[],
  blocked: Record<string, { type: string; note: string }>,
) {
  const map: Record<string, Record<string, { status: string; name: string; resId?: string }>> = {}
  const ensure = (ds: string) => { if (!map[ds]) map[ds] = {} }

  reservations.filter(r => r.status !== 'archived').forEach(res => {
    const ids = getRoomIds(res)
    if (!ids.length) return
    const start = new Date(res.checkin + 'T12:00:00')
    for (let i = 0; i < res.nights; i++) {
      const d = new Date(start); d.setDate(d.getDate() + i)
      const ds = d.toISOString().split('T')[0]
      ensure(ds)
      ids.forEach(rid => { map[ds][rid] = { status: res.status, name: `${res.firstName} ${res.lastName}`, resId: res.id } })
    }
  })

  Object.entries(blocked).forEach(([key, val]) => {
    const [date, rid] = key.split('|')
    ensure(date)
    map[date][rid] = { status: 'blocked', name: val.note || 'Bloqué' }
  })

  return map
}
