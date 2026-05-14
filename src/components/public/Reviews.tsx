const REVIEWS = [
  {
    text: "Un vrai petit coin de paradis ! La chambre était spacieuse et décorée avec beaucoup de goût, et le jardin apaisant. Le petit-déjeuner avec des produits locaux était délicieux. Nous reviendrons sans hésiter !",
    author: 'Flora & Dedy',
    date: 'Juillet 2025',
    initial: 'F',
  },
  {
    text: "Super séjour ! La chambre était super cosy et l'accueil vraiment top. J'ai adoré explorer les paysages autour d'Avèze, c'est magnifique et hyper ressourçant. Voyager seule ici était agréable et je me suis sentie comme à la maison !",
    author: 'Ophélie B.',
    date: 'Août 2025',
    initial: 'O',
  },
]

export default function Reviews() {
  return (
    <section id="avis" className="bg-cream py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <p className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-blush-dark mb-[.7rem]">
          ✦ Ce que disent nos hôtes
        </p>
        <h2 className="font-cormorant font-light text-espresso leading-[1.2]" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Avis voyageurs
        </h2>
        <div className="flex items-center gap-4 my-[1.6rem] text-blush text-[.8rem] tracking-[.3em]" aria-hidden>
          <div className="flex-1 h-px bg-linen" /><span>❀</span><div className="flex-1 h-px bg-linen" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          {REVIEWS.map(r => (
            <div key={r.author} className="bg-white border border-linen px-10 py-11 rounded-sm relative overflow-hidden">
              <div className="absolute top-2 right-6 font-cormorant text-[9rem] font-light text-blush-soft/45 leading-none pointer-events-none select-none" aria-hidden>
                &ldquo;
              </div>
              <div className="text-gold text-base mb-6 tracking-[.1em]" aria-label="5 étoiles sur 5">★★★★★</div>
              <p className="font-cormorant text-[1.12rem] italic text-espresso leading-[1.75] relative z-10">
                {r.text}
              </p>
              <div className="flex items-center gap-4 mt-7">
                <div className="w-11 h-11 rounded-full bg-blush-soft flex items-center justify-center font-cormorant text-[1.25rem] text-blush-dark flex-shrink-0" aria-hidden>
                  {r.initial}
                </div>
                <div>
                  <div className="font-cormorant text-[1.05rem] font-medium text-espresso">{r.author}</div>
                  <div className="text-[.75rem] text-umber mt-[.15rem]">{r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
