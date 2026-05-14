'use client'

import { useEffect } from 'react'
import { Reservation } from '@/lib/types'
import { STATUS_CLS, STATUS_LABEL, fmtDate, fmtDateTime, getRoomLabel } from '@/lib/utils'

interface Props {
  reservation: Reservation | null
  onClose: () => void
  onUpdateStatus: (id: string, status: Reservation['status']) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function ReservationModal({ reservation: r, onClose, onUpdateStatus, onDelete }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!r) return null

  const checkout = new Date(r.checkin + 'T12:00:00')
  checkout.setDate(checkout.getDate() + r.nights)

  const buildMailto = (confirmed: boolean) => {
    const subject = confirmed
      ? "Votre réservation est confirmée — Aux Portes d'Avèze"
      : "Aux Portes d'Avèze — Réponse à votre demande"
    const body = confirmed
      ? `Bonjour ${r.firstName},\n\nNous avons le plaisir de confirmer votre réservation aux Portes d'Avèze !\n\nChambre(s) : ${getRoomLabel(r)}\nArrivée : ${fmtDate(r.checkin)}\nDépart : ${fmtDate(checkout.toISOString().split('T')[0])}\nDurée : ${r.nights} nuit${r.nights > 1 ? 's' : ''}\nVoyageurs : ${r.guests}${r.totalEstimate ? `\nEstimation : ${r.totalEstimate} €` : ''}\n\nNous avons hâte de vous accueillir ! N'hésitez pas à nous contacter pour toute question.\n\nÀ très bientôt,\nFlorence & Xavier\nAux Portes d'Avèze`
      : `Bonjour ${r.firstName},\n\nMerci pour votre intérêt pour les Portes d'Avèze.\n\nMalheureusement, nous ne sommes pas en mesure d'honorer votre demande pour les dates souhaitées. N'hésitez pas à nous recontacter pour envisager d'autres dates, nous serons ravis de vous accueillir.\n\nCordialement,\nFlorence & Xavier\nAux Portes d'Avèze`
    window.open(`mailto:${r.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  const handleStatus = async (newStatus: Reservation['status']) => {
    await onUpdateStatus(r.id, newStatus)
    if (newStatus === 'confirmed' || newStatus === 'refused') buildMailto(newStatus === 'confirmed')
    onClose()
  }

  const handleDelete = async () => {
    await onDelete(r.id)
    onClose()
  }

  const btn = 'px-[.9rem] py-[.4rem] rounded-sm text-[.7rem] tracking-[.1em] uppercase border transition-all duration-150 cursor-pointer font-lato'

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-[.65rem] tracking-[.18em] uppercase text-umber mb-[.3rem]">{label}</label>
      <div className="text-[.9rem] text-espresso">{children}</div>
    </div>
  )

  return (
    <div
      className="fixed inset-0 bg-black/45 z-[500] flex items-center justify-center p-8"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-lg px-10 py-10 w-full max-w-[580px] max-h-[90vh] overflow-y-auto relative">
        <button onClick={onClose} className="absolute top-4 right-4 bg-none border-none text-[1.5rem] text-umber w-8 h-8 flex items-center justify-center rounded-full hover:bg-cream-2 cursor-pointer font-lato" aria-label="Fermer">×</button>

        <h2 className="font-cormorant text-[1.5rem] font-medium text-espresso mb-6 pr-8">
          {r.firstName} {r.lastName}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Statut"><span className={`text-[.65rem] font-bold tracking-[.1em] uppercase px-[.7rem] py-[.3rem] rounded-[10px] ${STATUS_CLS[r.status]}`}>{STATUS_LABEL[r.status]}</span></Field>
          <Field label="Reçue le">{fmtDateTime(r.createdAt)}</Field>
          <Field label="E-mail">{r.email}</Field>
          <Field label="Téléphone">{r.phone || '—'}</Field>
          <Field label="Arrivée">{fmtDate(r.checkin)}</Field>
          <Field label="Durée">{r.nights} nuit{r.nights > 1 ? 's' : ''}</Field>
          <Field label="Voyageurs">{r.guests} personne{r.guests > 1 ? 's' : ''}</Field>
          <Field label={`Chambre${r.rooms?.length > 1 ? 's' : ''}`}>{getRoomLabel(r)}</Field>
          {r.totalEstimate > 0 && <Field label="Estimation">{r.totalEstimate} €</Field>}
          {r.message && (
            <div className="col-span-2">
              <label className="block text-[.65rem] tracking-[.18em] uppercase text-umber mb-[.3rem]">Message</label>
              <div className="bg-cream border-l-[3px] border-blush-soft px-4 py-3 text-[.85rem] italic text-umber rounded-r-[3px]">
                {r.message}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 flex-wrap mt-6 pt-6 border-t border-linen">
          {r.status === 'pending' && <>
            <button className={`${btn} bg-st-confirmed-bg text-st-confirmed border-sage hover:bg-st-confirmed hover:text-white`} onClick={() => handleStatus('confirmed')}>✓ Accepter</button>
            <button className={`${btn} bg-st-refused-bg text-st-refused border-st-border-ref hover:bg-st-refused hover:text-white`} onClick={() => handleStatus('refused')}>✕ Refuser</button>
          </>}
          {(r.status === 'confirmed' || r.status === 'refused') && <>
            <button className={`${btn} bg-st-pending-bg text-st-pending-txt border-st-pending hover:bg-st-pending hover:text-[#3A2A00]`} onClick={() => handleStatus('pending')}>
              {r.status === 'confirmed' ? 'Remettre en attente' : 'Reconsidérer'}
            </button>
            <button className={`${btn} bg-st-archived-bg text-st-archived border-st-border-arch hover:bg-st-archived hover:text-white`} onClick={() => handleStatus('archived')}>Archiver</button>
          </>}
          {r.status === 'archived' && <>
            <button className={`${btn} bg-st-pending-bg text-st-pending-txt border-st-pending hover:bg-st-pending hover:text-[#3A2A00]`} onClick={() => handleStatus('pending')}>Restaurer</button>
            <button className={`${btn} bg-st-refused-bg text-st-refused border-st-border-ref hover:bg-st-refused hover:text-white`} onClick={handleDelete}>Supprimer</button>
          </>}
          <button className={`${btn} bg-cream-2 text-umber border-linen hover:bg-linen ml-auto`} onClick={onClose}>Fermer</button>
        </div>
      </div>
    </div>
  )
}
