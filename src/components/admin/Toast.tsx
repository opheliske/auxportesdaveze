'use client'

import { useEffect, useState } from 'react'
import { Toast as ToastType } from '@/lib/types'

interface Props {
  toasts: ToastType[]
  onRemove: (id: string) => void
}

function ToastItem({ toast, onRemove }: { toast: ToastType; onRemove: (id: string) => void }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onRemove(toast.id), 300)
    }, 3200)
    return () => clearTimeout(t)
  }, [toast.id, onRemove])

  const icon = toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'ℹ'
  const bar  = toast.type === 'success' ? 'bg-sage-dark' : toast.type === 'error' ? 'bg-st-refused' : 'bg-blue-400'

  return (
    <div
      className={`flex items-center gap-3 bg-espresso text-white px-5 py-[.85rem] rounded-[4px] shadow-[0_6px_20px_rgba(0,0,0,.2)] max-w-[320px] relative overflow-hidden transition-all duration-300
        ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'}`}
    >
      <div className={`absolute bottom-0 left-0 right-0 h-[3px] ${bar}`} />
      <span className="text-[.82rem]">{icon}</span>
      <span className="text-[.82rem]">{toast.message}</span>
    </div>
  )
}

export default function ToastContainer({ toasts, onRemove }: Props) {
  return (
    <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-[.6rem] pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  )
}
