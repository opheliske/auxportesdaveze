interface Props { pendingCount: number }

export default function Topbar({ pendingCount }: Props) {
  const now = new Date()
  const dateStr = now.toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <header className="bg-white border-b border-linen px-8 h-16 flex items-center justify-between sticky top-0 z-50">
      <div>
        <div className="font-cormorant text-[1.25rem] font-normal text-espresso">Bonjour, Florence ✿</div>
        <div className="text-[.72rem] text-umber mt-[.05rem] capitalize">{dateStr}</div>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="/"
          target="_blank"
          className="bg-cream-2 border border-linen text-umber px-4 py-2 rounded-sm text-[.75rem] tracking-[.1em] uppercase transition-colors duration-150 hover:bg-linen"
        >
          Voir le site →
        </a>
        {pendingCount > 0 && (
          <div className="bg-st-pending-bg border border-st-pending text-st-pending-txt px-[.9rem] py-[.4rem] rounded-[20px] text-[.75rem] font-bold">
            {pendingCount} demande{pendingCount > 1 ? 's' : ''} en attente
          </div>
        )}
      </div>
    </header>
  )
}
