import Image from 'next/image'

const ROOMS = [
  {
    id: 'glycine',
    name: 'Chambre Glycine',
    tag: 'Rez-de-chaussée',
    sub: 'cosy & pratique',
    desc: "Un espace simple et plein de charme au rez-de-chaussée, parfait pour un séjour en toute simplicité, accessible et lumineux.",
    price: 70,
    img: 'https://static.wixstatic.com/media/2e1af5_c839aff158f647aba987e73f2011d542~mv2.jpg/v1/fill/w_900,h_1125,al_c,q_85/2e1af5_c839aff158f647aba987e73f2011d542~mv2.jpg',
  },
  {
    id: 'capucine',
    name: 'Chambre Capucine',
    tag: 'À l\'étage',
    sub: 'chaleureuse en duo',
    desc: "Un cocon chaleureux idéal pour un séjour en duo. Décoration soignée, atmosphère reposante, fenêtre sur le village.",
    price: 80,
    img: 'https://static.wixstatic.com/media/2e1af5_e503ed7201564ebdbc7d025a1b217cf1~mv2.jpg/v1/fill/w_900,h_1125,al_c,q_85/2e1af5_e503ed7201564ebdbc7d025a1b217cf1~mv2.jpg',
  },
  {
    id: 'iris',
    name: 'Chambre Iris',
    tag: 'À l\'étage',
    sub: 'lits jumeaux & lumière',
    desc: "Une chambre lumineuse avec lits jumeaux, idéale pour des enfants, des amis, ou un voyage en solo dans le calme.",
    price: 70,
    img: 'https://static.wixstatic.com/media/2e1af5_a7789ad2e8b74a649cc48812b87bdc70~mv2.jpg/v1/fill/w_900,h_1125,al_c,q_85/2e1af5_a7789ad2e8b74a649cc48812b87bdc70~mv2.jpg',
  },
]

export default function Rooms() {
  return (
    <section id="chambres" className="bg-cream-2 py-[6.5rem] px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-lato font-light text-[.68rem] tracking-[.42em] uppercase text-blush-dark mb-[.7rem]">
          Nos chambres
        </div>
        <h2 className="font-cormorant font-light text-espresso leading-[1.2]" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Trois cocons romantiques
        </h2>
        <div className="flex items-center gap-4 my-6 text-blush text-[.85rem]">
          <div className="flex-1 h-px bg-linen" /><span>✦</span><div className="flex-1 h-px bg-linen" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {ROOMS.map(room => (
            <article
              key={room.id}
              className="bg-white border border-linen rounded-sm overflow-hidden shadow-[0_4px_28px_rgba(62,49,42,.06)] transition-all duration-350 hover:-translate-y-[7px] hover:shadow-[0_14px_44px_rgba(62,49,42,.13)]"
            >
              <div className="relative overflow-hidden">
                <span className="absolute top-4 left-4 z-10 bg-blush-dark text-white font-lato text-[.6rem] tracking-[.22em] uppercase px-[.85rem] py-[.38rem] rounded-[1px]">
                  {room.tag}
                </span>
                <Image
                  src={room.img}
                  alt={room.name}
                  width={900} height={1125}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-550 hover:scale-[1.05]"
                  loading="lazy"
                />
              </div>
              <div className="p-[1.6rem]">
                <h3 className="font-cormorant text-[1.4rem] font-medium text-espresso mb-[.2rem]">{room.name}</h3>
                <div className="font-italianno text-[1.3rem] text-blush leading-[1.2] mb-[.85rem]">{room.sub}</div>
                <p className="text-[.855rem] text-umber leading-[1.65] mb-5">{room.desc}</p>
                <div className="flex items-baseline gap-[.35rem] flex-wrap pt-5 border-t border-linen">
                  <span className="text-[.72rem] text-umber">À partir de</span>
                  <span className="font-cormorant text-[1.8rem] font-normal text-espresso leading-none">{room.price}€</span>
                  <span className="text-[.72rem] text-umber">/ nuit · 2 pers.</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
