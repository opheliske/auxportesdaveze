import Image from 'next/image'

const HIGHLIGHTS = [
  { icon: '⛰', title: 'Randonnées & volcans', desc: 'Puy de Sancy, Lac Pavin, sentiers balisés à toute saison.' },
  { icon: '🌿', title: 'Villages de caractère', desc: 'Besse, Saint-Nectaire, La Bourboule à quelques minutes.' },
  { icon: '♨', title: 'Thermes & bien-être', desc: 'Stations thermales historiques, sources chaudes et SPA.' },
  { icon: '🧀', title: 'Saveurs locales', desc: 'AOP Saint-Nectaire, Cantal, charcuteries et marchés gourmands.' },
]

export default function Region() {
  return (
    <section id="region" className="bg-cream-2 py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-blush-dark mb-[.7rem]">
          À deux pas
        </div>
        <h2 className="font-cormorant font-light text-espresso leading-[1.2]" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          L&apos;Auvergne à découvrir
        </h2>
        <div className="flex items-center gap-4 my-6 text-blush text-[.85rem]">
          <div className="flex-1 h-px bg-linen" /><span>✦</span><div className="flex-1 h-px bg-linen" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[4fr_7fr] gap-20 mt-12 items-start">
          <div>
            <Image
              src="https://static.wixstatic.com/media/2e1af5_ad3a894f48b3471797534ff5d05f400f~mv2.jpeg/v1/fill/w_900,h_1080,al_c,q_85/2e1af5_ad3a894f48b3471797534ff5d05f400f~mv2.jpeg"
              alt="Lac Pavin et paysages d'Auvergne"
              width={900} height={1080}
              className="w-full aspect-[5/6] object-cover rounded-sm"
              loading="lazy"
            />
          </div>

          <div>
            <h2 className="font-cormorant font-light text-espresso leading-[1.25] mb-4" style={{ fontSize: 'clamp(1.5rem,2.5vw,2rem)' }}>
              Partez à l&apos;aventure depuis notre maison
            </h2>
            <p className="text-[.95rem] text-umber leading-[1.85] mb-8">
              Avèze, niché dans les paysages préservés des Cévennes auvergnates, est le point de départ idéal pour explorer une région à la nature généreuse et au patrimoine vivant.
            </p>

            <ul className="list-none flex flex-col gap-7">
              {HIGHLIGHTS.map(h => (
                <li key={h.title} className="flex items-start gap-5">
                  <div className="text-[1.4rem] w-9 text-center mt-[.1rem] flex-shrink-0">{h.icon}</div>
                  <div>
                    <h4 className="font-cormorant text-[1.15rem] font-medium text-espresso mb-[.2rem]">{h.title}</h4>
                    <p className="text-[.83rem] text-umber leading-[1.6] m-0">{h.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
