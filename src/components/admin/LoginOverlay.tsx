'use client'

import { useState, FormEvent } from 'react'
import { supabase } from '@/lib/supabase'

interface Props { onSuccess: () => void }

export default function LoginOverlay({ onSuccess }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState(false)
  const [loading, setLoading]   = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)

    const { data, error: rpcError } = await supabase.rpc('verify_admin_credentials', {
      p_username: username.trim().toLowerCase(),
      p_password: password,
    })

    if (!rpcError && data === true) {
      sessionStorage.setItem('apa_auth', '1')
      onSuccess()
    } else {
      setError(true)
    }
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 z-[9000] bg-gradient-to-br from-cream to-blush-soft flex items-center justify-center">
      <div className="bg-white border border-linen rounded-lg px-14 py-14 w-full max-w-[420px] relative shadow-[0_20px_60px_rgba(62,49,42,.12)]
        before:content-[''] before:absolute before:inset-2 before:border before:border-blush-soft before:rounded-[4px] before:pointer-events-none">
        <div className="text-center mb-8">
          <div className="font-lato font-bold text-[.75rem] tracking-[.35em] uppercase text-umber">Aux Portes</div>
          <div className="font-italianno text-[2.5rem] text-blush-dark leading-none">d&apos;Avèze</div>
        </div>

        <h1 className="font-cormorant text-[1.4rem] font-normal text-center text-espresso mb-8">
          Espace de gestion
        </h1>

        {error && (
          <div className="bg-st-refused-bg text-st-refused border border-st-border-ref px-4 py-[.7rem] rounded-sm text-[.82rem] text-center mb-4" role="alert">
            Identifiants incorrects. Réessayez.
          </div>
        )}

        <form onSubmit={submit}>
          {[
            { id: 'loginUser', label: 'Identifiant', type: 'text',     val: username, set: setUsername, autoComplete: 'username' },
            { id: 'loginPass', label: 'Mot de passe', type: 'password', val: password, set: setPassword, autoComplete: 'current-password' },
          ].map(f => (
            <div key={f.id} className="mb-[1.1rem]">
              <label className="block text-[.68rem] tracking-[.2em] uppercase text-umber mb-2" htmlFor={f.id}>{f.label}</label>
              <input
                id={f.id} type={f.type} value={f.val} autoComplete={f.autoComplete}
                onChange={e => f.set(e.target.value)}
                className="w-full px-4 py-[.85rem] border border-linen rounded-sm text-[.9rem] font-light text-espresso outline-none transition-all duration-200 focus:border-blush-dark focus:ring-[3px] focus:ring-blush-dark/10"
              />
            </div>
          ))}

          <button
            type="submit" disabled={loading}
            className="w-full mt-2 bg-blush-dark text-white border-none py-4 text-[.8rem] tracking-[.2em] uppercase rounded-sm transition-colors duration-200 hover:bg-[#9e6d72] disabled:opacity-60 cursor-pointer font-lato"
          >
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        <p className="text-center text-[.75rem] text-umber/70 mt-6">
          Contactez Florence &amp; Xavier pour accéder à cet espace.
        </p>
      </div>
    </div>
  )
}
