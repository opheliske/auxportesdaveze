'use client'

import { Page } from '@/lib/types'

const NAV = [
  {
    page: 'dashboard' as Page,
    label: 'Tableau de bord',
    icon: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
  },
  {
    page: 'demandes' as Page,
    label: 'Demandes',
    icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    badge: true,
  },
  {
    page: 'calendrier' as Page,
    label: 'Calendrier',
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  },
  {
    page: 'tarifs' as Page,
    label: 'Tarifs & options',
    icon: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
  },
]

interface Props {
  currentPage: Page
  pendingCount: number
  onNavigate: (p: Page) => void
  onLogout: () => void
}

export default function Sidebar({ currentPage, pendingCount, onNavigate, onLogout }: Props) {
  return (
    <nav
      className="w-[240px] flex-shrink-0 bg-walnut text-white fixed top-0 left-0 bottom-0 flex flex-col z-[100] max-[980px]:w-16"
      aria-label="Navigation de l'administration"
    >
      <div className="px-5 py-6 pb-4 border-b border-white/7 max-[980px]:flex max-[980px]:justify-center max-[980px]:px-4">
        <div className="max-[980px]:hidden">
          <div className="font-lato font-bold text-[.65rem] tracking-[.3em] uppercase text-white/40">Aux Portes</div>
          <div className="font-italianno text-[1.8rem] text-blush-soft leading-[1.1]">d&apos;Avèze</div>
        </div>
        <div className="hidden max-[980px]:block font-italianno text-[1.4rem] text-blush-soft">A</div>
      </div>

      <div className="flex-1 py-4 overflow-y-auto">
        {NAV.map(n => (
          <button
            key={n.page}
            data-page={n.page}
            onClick={() => onNavigate(n.page)}
            className={`flex items-center gap-[.9rem] px-5 py-[.85rem] text-[.82rem] font-normal w-full text-left border-none bg-none transition-all duration-150 relative cursor-pointer
              max-[980px]:justify-center max-[980px]:px-4
              ${currentPage === n.page ? 'bg-blush/12 text-blush-soft' : 'text-white/55 hover:bg-white/6 hover:text-white/85'}`}
          >
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] flex-shrink-0 opacity-80 stroke-current fill-none"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {n.icon}
            </svg>
            <span className="max-[980px]:hidden">{n.label}</span>
            {n.badge && pendingCount > 0 && (
              <span className="bg-st-refused text-white rounded-[10px] text-[.65rem] font-bold px-2 py-[.15rem] ml-auto min-w-[20px] text-center max-[980px]:absolute max-[980px]:top-[.4rem] max-[980px]:right-[.4rem]">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="px-5 py-4 border-t border-white/7 max-[980px]:flex max-[980px]:flex-col max-[980px]:items-center max-[980px]:px-3">
        <div className="flex items-center gap-3 mb-3 max-[980px]:justify-center">
          <div className="w-[34px] h-[34px] rounded-full bg-blush-dark flex items-center justify-center font-cormorant text-base flex-shrink-0">F</div>
          <div className="max-[980px]:hidden">
            <div className="text-[.82rem] text-white/80">Florence</div>
            <div className="text-[.68rem] text-white/35">Propriétaire</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-[.6rem] text-[.72rem] text-white/35 bg-none border-none py-[.4rem] transition-colors duration-200 hover:text-white/70 tracking-[.1em] uppercase cursor-pointer font-lato"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span className="max-[980px]:hidden">Déconnexion</span>
        </button>
      </div>
    </nav>
  )
}
