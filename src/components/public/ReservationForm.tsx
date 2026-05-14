'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

const ROOMS_DEF = [
  { id: 'glycine',  label: 'Chambre Glycine',  detail: 'Rez-de-chaussée · 2 personnes',        price: 70 },
  { id: 'capucine', label: 'Chambre Capucine', detail: 'Étage · 2 personnes',                   price: 80 },
  { id: 'iris',     label: 'Chambre Iris',     detail: 'Étage · lits jumeaux · 2 personnes',    price: 70 },
]

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '3ebea438-5923-4f47-9e26-231b969b3c7b'

interface FormData {
  firstName: string; lastName: string; email: string; phone: string
  checkin: string; nights: number; guests: number; message: string
}

export default function ReservationForm() {
  const [selected, setSelected]   = useState<string[]>([])
  const [form, setForm]           = useState<FormData>({ firstName:'', lastName:'', email:'', phone:'', checkin:'', nights:2, guests:2, message:'' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone]           = useState(false)
  const [noRoom, setNoRoom]       = useState(false)
  const [today, setToday]         = useState('')

  useEffect(() => { setToday(new Date().toISOString().split('T')[0]) }, [])

  const selectedRooms = ROOMS_DEF.filter(r => selected.includes(r.id))
  const total = selectedRooms.reduce((s, r) => s + r.price, 0) * form.nights

  const toggleRoom = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id])
    setNoRoom(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRooms.length) { setNoRoom(true); return }
    setSubmitting(true)

    const res = {
      id:             'res_' + Date.now(),
      status:         'pending',
      created_at:     new Date().toISOString(),
      first_name:     form.firstName,
      last_name:      form.lastName,
      email:          form.email,
      phone:          form.phone,
      checkin:        form.checkin,
      nights:         form.nights,
      guests:         form.guests,
      rooms:          selectedRooms,
      room:           selectedRooms.map(r => r.label).join(', '),
      total_estimate: total,
      message:        form.message,
    }

    await supabase.from('reservations').insert(res)

    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nouvelle demande de réservation — ${form.firstName} ${form.lastName}`,
          from_name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          phone: form.phone,
          checkin: form.checkin,
          nights: form.nights,
          guests: form.guests,
          rooms: res.room,
          total: `${total} €`,
          message: form.message,
        }),
      })
    } catch {}

    setDone(true)
    setSubmitting(false)
  }

  if (done) {
    return (
      <section id="reservation" className="bg-cream-2 py-[6.5rem] px-8">
        <div className="max-w-[1100px] mx-auto text-center">
          <div className="bg-sage-dark text-white px-7 py-5 rounded-sm inline-block text-[.95rem] leading-relaxed" role="alert">
            ✓ Votre demande a bien été envoyée ! Xavier &amp; Florence vous répondront dans les meilleurs délais.
          </div>
        </div>
      </section>
    )
  }

  const inputCls = "bg-white border border-linen rounded-sm px-4 py-[.8rem] font-lato text-[.9rem] font-light text-espresso outline-none transition-colors duration-200 focus:border-blush-dark focus:ring-[3px] focus:ring-blush-dark/10 w-full"

  return (
    <section id="reservation" className="bg-cream-2 py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <p className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-blush-dark mb-[.7rem] text-center">
          ✦ Planifier mon séjour
        </p>
        <h2 className="font-cormorant font-light text-espresso leading-[1.2] text-center" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Demande de réservation
        </h2>
        <div className="flex items-center gap-4 my-[1.6rem] text-blush text-[.8rem] tracking-[.3em]" aria-hidden>
          <div className="flex-1 h-px bg-linen" /><span>❀</span><div className="flex-1 h-px bg-linen" />
        </div>

        <div className="relative bg-cream border border-blush-soft rounded-[4px] px-[3.8rem] py-[3.8rem] mt-14 max-w-[820px] mx-auto before:content-[''] before:absolute before:inset-[10px] before:border before:border-linen before:rounded-sm before:pointer-events-none max-sm:px-6 max-sm:py-8">
          <p className="font-cormorant text-[1.1rem] italic text-umber text-center mb-10 relative z-10">
            Remplissez ce formulaire et nous vous répondrons dans les 24 heures pour confirmer votre séjour.
          </p>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-2 gap-5 relative z-10 max-sm:grid-cols-1">
            {/* Names */}
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-firstName">Prénom *</label>
              <input id="res-firstName" className={inputCls} required value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} autoComplete="given-name" />
            </div>
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-lastName">Nom *</label>
              <input id="res-lastName" className={inputCls} required value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} autoComplete="family-name" />
            </div>
            {/* Contact */}
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-email">Adresse e-mail *</label>
              <input id="res-email" type="email" className={inputCls} required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} autoComplete="email" />
            </div>
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-phone">Téléphone</label>
              <input id="res-phone" type="tel" className={inputCls} value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} autoComplete="tel" />
            </div>
            {/* Dates */}
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-checkin">Date d&apos;arrivée *</label>
              <input id="res-checkin" type="date" className={inputCls} required min={today} value={form.checkin} onChange={e => setForm(f => ({ ...f, checkin: e.target.value }))} />
            </div>
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-nights">Nombre de nuitées (min. 2) *</label>
              <input id="res-nights" type="number" className={inputCls} required min={2} max={30} value={form.nights} onChange={e => setForm(f => ({ ...f, nights: parseInt(e.target.value) || 2 }))} />
            </div>

            {/* Room picker */}
            <div className="col-span-2 max-sm:col-span-1 flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber">Chambre(s) souhaitée(s) *</label>
              {noRoom && <p className="text-st-refused text-[.78rem]">Veuillez sélectionner au moins une chambre.</p>}
              <div className="flex flex-col gap-[.6rem]">
                {ROOMS_DEF.map(room => {
                  const checked = selected.includes(room.id)
                  return (
                    <label
                      key={room.id}
                      className={`flex items-center gap-4 px-5 py-[.9rem] border rounded-sm cursor-pointer transition-all duration-200 select-none
                        ${checked ? 'border-blush-dark bg-blush-dark/6' : 'border-linen bg-white hover:border-blush'}`}
                    >
                      <div className={`w-[18px] h-[18px] rounded-sm border flex-shrink-0 relative transition-all duration-200
                        ${checked ? 'bg-blush-dark border-blush-dark' : 'border-linen'}`}>
                        {checked && (
                          <svg viewBox="0 0 14 14" className="absolute inset-0 w-full h-full p-[2px]">
                            <polyline points="2,7 5,11 12,3" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                      <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleRoom(room.id)} />
                      <div className="flex-1 min-w-0">
                        <div className="font-cormorant text-[1.08rem] font-medium text-espresso">{room.label}</div>
                        <div className="text-[.72rem] text-umber mt-[.1rem]">{room.detail}</div>
                      </div>
                      <div className="font-cormorant text-[1.25rem] font-normal text-blush-dark flex-shrink-0 whitespace-nowrap">
                        {room.price} €<small className="font-lato text-[.68rem] font-light text-umber">/nuit</small>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Guests */}
            <div className="flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-guests">Nombre de personnes *</label>
              <input id="res-guests" type="number" className={inputCls} required min={1} max={6} value={form.guests} onChange={e => setForm(f => ({ ...f, guests: parseInt(e.target.value) || 1 }))} />
            </div>

            {/* Message */}
            <div className="col-span-2 max-sm:col-span-1 flex flex-col gap-[.55rem]">
              <label className="text-[.68rem] tracking-[.22em] uppercase text-umber" htmlFor="res-message">Message (questions, besoins particuliers…)</label>
              <textarea id="res-message" rows={4} className={`${inputCls} resize-y min-h-[110px] leading-relaxed`}
                placeholder="Précisions sur votre séjour, régime alimentaire, occasion spéciale…"
                value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              />
            </div>

            {/* Price estimate */}
            {selectedRooms.length > 0 && form.nights > 0 && (
              <div className="col-span-2 max-sm:col-span-1 flex items-center justify-between gap-3 flex-wrap bg-cream-2 border border-linen rounded-sm px-6 py-5">
                <div className="flex-1 min-w-0">
                  <div className="text-[.65rem] tracking-[.2em] uppercase text-umber mb-[.2rem]">Estimation pour votre séjour</div>
                  <div className="text-[.82rem] text-umber italic">
                    {selectedRooms.map(r => r.label).join(', ')} · {form.nights} nuit{form.nights > 1 ? 's' : ''}
                  </div>
                </div>
                <div className="font-cormorant text-[2.4rem] font-light text-espresso">{total} €</div>
                <div className="text-[.65rem] text-umber/65 w-full">Tarif indicatif · sera confirmé par Florence &amp; Xavier</div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="col-span-2 max-sm:col-span-1 bg-blush-dark text-white border-none py-[1.1rem] px-10 font-lato font-normal text-[.8rem] tracking-[.22em] uppercase rounded-sm transition-colors duration-200 hover:bg-[#9e6d72] mt-2 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Envoi en cours…' : "Envoyer ma demande"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
