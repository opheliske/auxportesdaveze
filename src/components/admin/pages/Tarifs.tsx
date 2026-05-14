'use client'

import { useState, useEffect } from 'react'
import { Pricing, Season, Rules } from '@/lib/types'

const ROOMS_CFG = [
  { id: 'glycine',  label: 'Chambre Glycine',  cls: 'border-t-blush-dark' },
  { id: 'capucine', label: 'Chambre Capucine', cls: 'border-t-sage-dark' },
  { id: 'iris',     label: 'Chambre Iris',     cls: 'border-t-blue-300' },
]

interface Props {
  pricing: Pricing
  seasons: Season[]
  rules: Rules
  onSave: (pricing: Pricing, seasons: Season[], rules: Rules) => Promise<void>
}

export default function Tarifs({ pricing: initPricing, seasons: initSeasons, rules: initRules, onSave }: Props) {
  const [pricing, setPricing] = useState<Pricing>(initPricing)
  const [seasons, setSeasons] = useState<Season[]>(initSeasons)
  const [rules, setRules]     = useState<Rules>(initRules)
  const [dirty, setDirty]     = useState(false)
  const [saving, setSaving]   = useState(false)

  useEffect(() => { setPricing(initPricing) }, [initPricing])
  useEffect(() => { setSeasons(initSeasons) }, [initSeasons])
  useEffect(() => { setRules(initRules) }, [initRules])

  const mark = () => setDirty(true)

  const updatePricing = (roomId: string, key: 'weekday' | 'weekend', val: number) => {
    setPricing(p => ({ ...p, [roomId]: { ...p[roomId], [key]: val } })); mark()
  }
  const updateSeason = (i: number, key: keyof Season, val: string | number) => {
    setSeasons(s => s.map((x, j) => j === i ? { ...x, [key]: val } : x)); mark()
  }
  const updateRule = (key: keyof Rules, val: string | number) => {
    setRules(r => ({ ...r, [key]: val })); mark()
  }

  const handleSave = async () => {
    setSaving(true)
    await onSave(pricing, seasons, rules)
    setDirty(false)
    setSaving(false)
  }

  const inputCls = "px-[.85rem] py-[.6rem] border border-linen rounded-sm text-[.95rem] text-espresso outline-none transition-colors duration-200 focus:border-blush-dark w-full font-lato"
  const blockCls = "bg-white border border-linen rounded-[4px] px-6 py-6 mb-5"

  return (
    <div className="pb-20">
      {/* Room pricing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        {ROOMS_CFG.map(r => (
          <div key={r.id} className={`bg-white border border-linen rounded-[4px] px-6 py-6 border-t-[3px] ${r.cls}`}>
            <div className="font-cormorant text-[1.25rem] font-medium text-espresso mb-4">{r.label}</div>
            {[
              { key: 'weekday' as const, label: 'Prix semaine (€/nuit)' },
              { key: 'weekend' as const, label: 'Prix week-end (€/nuit)' },
            ].map(f => (
              <div key={f.key} className="flex flex-col gap-[.4rem] mb-[.9rem]">
                <div className="text-[.65rem] tracking-[.18em] uppercase text-umber">{f.label}</div>
                <input
                  type="number" min={0} className={inputCls}
                  value={pricing[r.id]?.[f.key] ?? 0}
                  onChange={e => updatePricing(r.id, f.key, parseFloat(e.target.value) || 0)}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Seasons */}
      <div className={blockCls}>
        <div className="font-cormorant text-[1.1rem] font-medium text-espresso mb-5 pb-3 border-b border-linen">
          Saisons &amp; coefficients
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {seasons.map((s, i) => (
            <div key={s.id} className="bg-cream border border-linen rounded-[3px] p-4">
              <div className="text-[.75rem] font-bold tracking-[.1em] uppercase text-umber mb-3">{s.name}</div>
              <div className="flex flex-col gap-[.4rem] mb-[.9rem]">
                <div className="text-[.65rem] tracking-[.18em] uppercase text-umber">Dates</div>
                <input type="text" className={inputCls} value={s.dates} onChange={e => updateSeason(i, 'dates', e.target.value)} />
              </div>
              <div className="flex flex-col gap-[.4rem]">
                <div className="text-[.65rem] tracking-[.18em] uppercase text-umber">Coefficient ×</div>
                <input type="number" min={0.5} max={3} step={0.05} className={inputCls} value={s.modifier} onChange={e => updateSeason(i, 'modifier', parseFloat(e.target.value) || 1)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div className={blockCls}>
        <div className="font-cormorant text-[1.1rem] font-medium text-espresso mb-5 pb-3 border-b border-linen">
          Règles de séjour
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: 'minNights' as const, label: 'Séjour minimum (nuits)', type: 'number', min: 1 },
            { key: 'taxStay'   as const, label: 'Taxe de séjour (€/nuit/pers.)', type: 'number', step: '0.1', min: 0 },
            { key: 'checkin'   as const, label: 'Heure de check-in',  type: 'time' },
            { key: 'checkout'  as const, label: 'Heure de check-out', type: 'time' },
          ].map(f => (
            <div key={f.key} className="flex flex-col gap-[.4rem]">
              <div className="text-[.65rem] tracking-[.18em] uppercase text-umber">{f.label}</div>
              <input
                type={f.type} className={inputCls}
                value={rules[f.key] as string | number}
                min={f.min} step={f.step}
                onChange={e => updateRule(f.key, f.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Save bar */}
      {dirty && (
        <div className="fixed bottom-0 left-[240px] right-0 bg-espresso text-white px-8 py-4 flex items-center justify-between z-[200] max-[980px]:left-16">
          <div className="text-[.85rem]">✦ Modifications non enregistrées</div>
          <button
            onClick={handleSave} disabled={saving}
            className="bg-white text-espresso border-none px-6 py-[.6rem] rounded-sm text-[.8rem] tracking-[.12em] uppercase font-bold transition-colors duration-150 hover:bg-cream-2 disabled:opacity-60 cursor-pointer font-lato"
          >
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </div>
      )}
    </div>
  )
}
