const CARDS = [
  {
    name: 'Chambre Glycine',
    sub: 'RDC · 2 personnes',
    price: 70,
    perks: ['Petit-déjeuner inclus', 'Linge de maison fourni', 'Wifi & parking gratuits'],
  },
  {
    name: 'Chambre Capucine',
    sub: 'Étage · 2 personnes',
    price: 80,
    perks: ['Petit-déjeuner inclus', 'Vue sur le village', 'Plateau de courtoisie'],
  },
  {
    name: 'Chambre Iris',
    sub: 'Étage · 2 personnes',
    price: 70,
    perks: ['Petit-déjeuner inclus', 'Lits jumeaux', 'Idéale enfants ou amis'],
  },
]

export default function PublicPricing() {
  return (
    <section id="tarifs" className="bg-walnut py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-white/45 mb-[.7rem]">
          Nos tarifs
        </div>
        <h2 className="font-cormorant font-light text-white leading-[1.2]" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Séjour à la nuitée
        </h2>
        <div className="flex items-center gap-4 my-6 text-white/18 text-[.85rem]">
          <div className="flex-1 h-px bg-white/12" /><span>✦</span><div className="flex-1 h-px bg-white/12" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {CARDS.map(c => (
            <div
              key={c.name}
              className="border border-white/12 rounded-[4px] px-8 py-11 text-center text-white transition-all duration-250 hover:bg-white/5 hover:border-white/22"
            >
              <h3 className="font-cormorant text-[1.4rem] font-normal mb-[.2rem]">{c.name}</h3>
              <div className="font-italianno text-[1.2rem] text-blush-soft mb-6 leading-[1.3]">{c.sub}</div>
              <div className="font-cormorant font-light leading-none mb-[.35rem]" style={{ fontSize: '4.5rem' }}>
                <sup className="font-lato text-[.58rem] font-light tracking-[.1em] text-white/50 align-super leading-none">
                  à partir de
                </sup>
                {c.price}
                <sup className="font-cormorant text-[1.8rem] align-super">€</sup>
              </div>
              <div className="text-[.68rem] tracking-[.22em] uppercase text-white/40 mb-8">par nuit</div>
              <ul className="list-none text-left text-[.875rem] font-light leading-[2.1]">
                {c.perks.map(p => (
                  <li key={p} className="before:content-['✦__'] before:text-gold before:text-[.58rem] before:align-middle">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-[.7rem] tracking-[.2em] uppercase text-white/30">
          Séjour minimum 2 nuits · Tarifs susceptibles de varier selon la saison
        </p>
      </div>
    </section>
  )
}
