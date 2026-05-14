import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="bg-cream py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-blush-dark mb-[.7rem]">
          Notre histoire
        </div>
        <h2 className="font-cormorant font-light text-espresso leading-[1.2]" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Une maison, un esprit de famille
        </h2>
        <div className="flex items-center gap-4 my-[1.6rem] text-blush text-[.8rem] tracking-[.3em]">
          <div className="flex-1 h-px bg-linen" />
          <span>✦</span>
          <div className="flex-1 h-px bg-linen" />
        </div>

        <div className="grid gap-20 mt-12 grid-cols-1 md:grid-cols-[5fr_7fr] items-start">
          {/* Photo */}
          <div>
            <Image
              src="https://static.wixstatic.com/media/2e1af5_7e5abf6167504872a1a63bd37dfe6d05~mv2.jpg/v1/fill/w_900,h_1125,al_c,q_85/2e1af5_7e5abf6167504872a1a63bd37dfe6d05~mv2.jpg"
              alt="Xavier et Florence, vos hôtes"
              width={900} height={1125}
              className="w-full aspect-[4/5] object-cover rounded-sm"
              loading="lazy"
            />
          </div>

          {/* Text */}
          <div>
            {[
              "Nous sommes Xavier et Florence, deux passionnés de voyages qui ont eu un véritable coup de cœur pour l'Auvergne. Après avoir exploré de nombreux horizons, nous avons choisi de poser nos valises à Avèze pour y créer notre maison d'hôtes.",
              "Notre souhait : partager avec vous notre amour pour cette région authentique et vous accueillir avec toute la chaleur et la convivialité qui nous tiennent à cœur.",
              "Aujourd'hui, nous fêtons déjà deux années de rencontres et de beaux moments partagés. Ces expériences nous ont permis de découvrir les plus belles balades et activités locales, que nous serons heureux de vous faire découvrir à votre tour.",
            ].map((p, i) => (
              <p key={i} className="leading-[1.9] text-umber mb-5 text-[.95rem]">{p}</p>
            ))}

            <p className="text-[.88rem] text-umber border-l-2 border-blush-soft pl-[.85rem] -mt-2 mb-0">
              Notre border collie <em>Roxie</em> fait partie de la famille — elle sera là pour vous accueillir avec autant d&apos;enthousiasme que nous.
            </p>

            <div className="font-italianno text-[2.8rem] text-blush-dark mt-7 mb-8 leading-none">
              Xavier &amp; Florence
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ['3',   'Chambres'],
                ['8',   'Voyageurs'],
                ['2 ans','d\'accueil'],
                ['4,9', '★ Avis'],
              ].map(([num, lbl]) => (
                <div key={lbl} className="bg-white border border-linen p-4 text-center rounded-sm">
                  <div className="font-cormorant text-[1.9rem] font-normal text-blush-dark leading-none">{num}</div>
                  <div className="text-[.65rem] tracking-[.2em] uppercase text-umber mt-1">{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
