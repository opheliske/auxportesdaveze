'use client'

import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkCls = scrolled
    ? 'text-umber hover:!text-blush-soft'
    : 'text-white/90 hover:!text-blush-soft'

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-10 h-[72px] transition-all duration-400
        ${scrolled ? 'bg-cream/93 backdrop-blur-[14px] shadow-[0_1px_0_#E6DBC9]' : ''}`}
    >
      {/* Logo */}
      <div className="text-center leading-none" aria-label="Aux Portes d'Avèze">
        <div className={`font-lato font-bold text-[.8rem] tracking-[.3em] uppercase transition-colors duration-300 ${scrolled ? 'text-espresso' : 'text-white'}`}>
          Aux Portes
        </div>
        <div className={`font-italianno text-[1.7rem] leading-none transition-colors duration-300 ${scrolled ? 'text-blush-dark' : 'text-white/85'}`}>
          d&apos;Avèze
        </div>
      </div>

      {/* Desktop links */}
      <div className={`hidden md:flex items-center gap-8 ${linkCls}`}>
        {[
          ['#about',       'La maison'],
          ['#chambres',    'Les chambres'],
          ['#services',    'Services'],
          ['#region',      'La région'],
          ['#tarifs',      'Tarifs'],
        ].map(([href, label]) => (
          <a key={href} href={href}
            className="font-lato font-normal text-[.72rem] tracking-[.18em] uppercase transition-colors duration-200"
          >{label}</a>
        ))}
        <a href="#reservation"
          className="!bg-blush-dark !text-white px-[1.4rem] py-[.55rem] rounded-sm text-[.72rem] tracking-[.18em] uppercase transition-colors duration-200 hover:!bg-[#9e6d72]"
        >
          Réserver
        </a>
      </div>

      {/* Burger */}
      <button
        className="md:hidden flex flex-col gap-[5px] bg-none border-none p-1 cursor-pointer"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(o => !o)}
      >
        {[0,1,2].map(i => (
          <span key={i} className={`block w-6 h-[1.5px] transition-all duration-300 ${scrolled ? 'bg-espresso' : 'bg-white'}`} />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden fixed top-[72px] left-0 right-0 bg-cream flex flex-col gap-6 px-6 py-8 shadow-[0_6px_30px_rgba(0,0,0,.12)] z-[999]">
          {[
            ['#about',       'La maison'],
            ['#chambres',    'Les chambres'],
            ['#services',    'Services'],
            ['#region',      'La région'],
            ['#tarifs',      'Tarifs'],
            ['#reservation', 'Réserver'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`text-umber text-[.85rem] tracking-[.12em] uppercase font-normal
                ${href === '#reservation' ? 'bg-blush-dark text-white text-center py-3 rounded-sm' : ''}`}
            >{label}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
