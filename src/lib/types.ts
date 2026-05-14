export interface Room {
  id: string
  label: string
  detail: string
  price: number
}

export interface Reservation {
  id: string
  status: 'pending' | 'confirmed' | 'refused' | 'archived'
  createdAt: string
  firstName: string
  lastName: string
  email: string
  phone: string
  checkin: string
  nights: number
  guests: number
  rooms: Room[]
  room: string
  totalEstimate: number
  message: string
}

export interface Pricing {
  [roomId: string]: { weekday: number; weekend: number }
}

export interface BlockedEntry {
  type: 'blocked'
  note: string
}

export interface BlockedDates {
  [key: string]: BlockedEntry
}

export interface Season {
  id: string
  name: string
  dates: string
  modifier: number
}

export interface Rules {
  minNights: number
  checkin: string
  checkout: string
  taxStay: number
}

export type Page = 'dashboard' | 'demandes' | 'calendrier' | 'tarifs'
export type Filter = 'pending' | 'confirmed' | 'refused' | 'archived' | 'all'

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}
