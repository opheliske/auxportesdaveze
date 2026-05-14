'use client'

export default function Hero() {
  return (
    <section
      id="accueil"
      className="h-screen min-h-[600px] relative flex items-center justify-center overflow-hidden text-center"
      aria-label="Bienvenue à Aux Portes d'Avèze"
    >
      {/* Background image with zoom */}
      <div
        className="absolute inset-[-10%] animate-heroZoom bg-center bg-cover"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80')" }}
        role="img"
        aria-label="Paysage d'Auvergne"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/72" />

      <div className="relative z-10 px-8 max-w-[720px]">
        <p className="font-italianno text-[2.8rem] text-white/75 mb-1">Bienvenue chez nous</p>
        <h1 className="font-cormorant font-light text-white leading-[1.05] mb-4 tracking-[.02em]"
          style={{ fontSize: 'clamp(3.2rem, 8vw, 5.8rem)' }}
        >
          Aux Portes<br />d&apos;Avèze
        </h1>
        <p className="font-lato font-light text-[.78rem] tracking-[.32em] uppercase text-white/65 mb-11">
          Maison d&apos;hôtes de charme &middot; Cœur de l&apos;Auvergne
        </p>
        <a
          href="#reservation"
          className="inline-block border border-white/65 text-white px-[2.8rem] py-4 font-lato font-light text-[.78rem] tracking-[.22em] uppercase transition-all duration-300 hover:bg-white/14 hover:border-white"
        >
          Réserver mon séjour
        </a>
      </div>

      {/* Scroll hint */}
      <button
        className="absolute bottom-10 left-1/2 z-10 font-lato font-light text-[.72rem] tracking-[.22em] uppercase text-white/50 flex flex-col items-center gap-2 bg-transparent border-none cursor-pointer animate-heroBounce"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Défiler vers le bas"
      >
        Découvrir ↓
      </button>
    </section>
  )
}
