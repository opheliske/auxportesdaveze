export default function Footer() {
  return (
    <footer className="bg-walnut text-white/58">
      <div className="px-8 pt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1.6fr_1fr] gap-12 max-w-[1100px] mx-auto">
          {/* Brand */}
          <div>
            <div className="font-cormorant text-[1.55rem] text-white">Aux Portes</div>
            <div className="font-italianno text-[1.9rem] text-blush-soft leading-[1.1]">d&apos;Avèze</div>
            <p className="text-[.85rem] leading-[1.75] mt-4">
              Maison d&apos;hôtes de charme au cœur de l&apos;Auvergne. Un accueil chaleureux, des chambres soignées et une nature préservée pour ressourcer l&apos;âme.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="font-lato font-bold text-[.65rem] tracking-[.28em] uppercase text-white/35 mb-5">Navigation</div>
            <ul className="list-none flex flex-col gap-[.7rem]">
              {[['#about','La maison'],['#chambres','Les chambres'],['#services','Services'],['#region','La région'],['#tarifs','Tarifs'],['#reservation','Réserver']].map(([h,l]) => (
                <li key={h}><a href={h} className="text-[.875rem] transition-colors duration-200 hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-lato font-bold text-[.65rem] tracking-[.28em] uppercase text-white/35 mb-5">Nous trouver</div>
            {[
              { label: 'Adresse',   val: 'Avèze, 63690\nPuy-de-Dôme, Auvergne' },
              { label: 'E-mail',    val: 'florence.legras.noel@laposte.net' },
              { label: 'Téléphone', val: '+33 (0)6 52 25 66 12' },
            ].map(({ label, val }) => (
              <div key={label} className="text-[.875rem] leading-[1.7] mb-[.9rem]">
                <strong className="block text-white/35 font-normal text-[.62rem] tracking-[.22em] uppercase mb-[.15rem]">{label}</strong>
                {val.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}
              </div>
            ))}
          </div>

          {/* Practical */}
          <div>
            <div className="font-lato font-bold text-[.65rem] tracking-[.28em] uppercase text-white/35 mb-5">Pratique</div>
            <ul className="list-none flex flex-col gap-[.7rem]">
              {[['Check-in','Dès 16h'],['Check-out','Avant 11h'],['Séjour min.','2 nuits'],['Petit-déj.','Inclus']].map(([k,v]) => (
                <li key={k} className="text-[.875rem]">
                  <span className="text-white/35 text-[.65rem] uppercase tracking-[.12em]">{k} · </span>{v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/7 mt-[4.5rem] py-[1.6rem] px-8">
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <div className="text-[.72rem] text-white/28">© 2025 Aux Portes d&apos;Avèze &nbsp;·&nbsp; Tous droits réservés</div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[.62rem] text-white/18">{process.env.NEXT_PUBLIC_COMMIT_SHA}</span>
            <a href="/admin" className="text-[.72rem] text-white/18 transition-colors duration-200 hover:text-white/45">
              Espace gestion →
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
