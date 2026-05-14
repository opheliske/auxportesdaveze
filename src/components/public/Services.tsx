const SERVICES = [
  {
    name: 'Wifi gratuit',
    desc: 'Connexion haut débit dans toute la maison',
    icon: <><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="#B8848A" stroke="none"/></>,
  },
  {
    name: 'Petit-déjeuner',
    desc: 'Inclus — produits locaux & faits maison',
    icon: <><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></>,
  },
  {
    name: 'Parking privé',
    desc: 'Espace sécurisé, gratuit & sans réservation',
    icon: <><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>,
  },
  {
    name: 'Lave-linge',
    desc: 'Disponible sur demande, en accès libre',
    icon: <><path d="M22 12H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></>,
  },
  {
    name: 'Cuisine équipée',
    desc: 'Partagée, entièrement équipée pour cuisiner',
    icon: <path d="M3 11l19-9-9 19-2-8-8-2z" />,
  },
  {
    name: 'Jardin & BBQ',
    desc: 'Terrasse fleurie, salon de jardin, barbecue',
    icon: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  },
  {
    name: 'Plateau courtoisie',
    desc: 'Thé, café, biscuits artisanaux en chambre',
    icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
  },
  {
    name: 'Linge fourni',
    desc: 'Serviettes, draps et linge de bain inclus',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-cream py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <p className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-blush-dark mb-[.7rem]">
          ✦ Le confort chez nous
        </p>
        <h2 className="font-cormorant font-light text-espresso leading-[1.2]" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Services &amp; équipements
        </h2>
        <div className="flex items-center gap-4 my-[1.6rem] text-blush text-[.8rem] tracking-[.3em]" aria-hidden>
          <div className="flex-1 h-px bg-linen" /><span>❀</span><div className="flex-1 h-px bg-linen" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
          {SERVICES.map(s => (
            <div key={s.name} className="text-center px-5 py-8">
              <div className="w-16 h-16 rounded-full bg-cream-2 border border-linen mx-auto mb-[1.1rem] flex items-center justify-center" aria-hidden>
                <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] stroke-blush-dark fill-none"
                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {s.icon}
                </svg>
              </div>
              <div className="font-cormorant text-[1.1rem] font-medium text-espresso mb-[.3rem]">{s.name}</div>
              <div className="text-[.78rem] text-umber leading-[1.55]">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
