// "Why it matters to you" strip: each button opens its card in Who It's For.
const ITEMS = [
  { id: 'electrical', label: 'Electrical Contractor' },
  { id: 'gc', label: 'General Contractor' },
  { id: 'concrete', label: 'Concrete' },
  { id: 'owner', label: 'Owner / Developer' },
  { id: 'safety', label: 'Safety & Insurance' },
  { id: 'engineer', label: 'Engineer' },
]

function go(id) {
  try {
    const u = new URL(window.location.href)
    u.searchParams.set('trade', id)
    u.hash = 'trades'
    window.history.replaceState(null, '', u)
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent('select-trade', { detail: id }))
  const el = document.getElementById('trades')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function WhyItMatters() {
  return (
    <section id="why-it-matters" className="border-t border-steel-line bg-steel-panel py-10">
      <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
        <div className="mono-label text-xs text-signal">Why it matters to you</div>
        <h2 className="mt-2 font-display text-2xl font-semibold text-steel-bright md:text-3xl">Tap your role.</h2>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
          {ITEMS.map((it) => (
            <button
              key={it.id}
              type="button"
              data-cursor-hover
              onClick={() => go(it.id)}
              className="mono-label border border-signal/60 px-4 py-3 text-[11px] text-steel-bright transition-colors hover:bg-signal hover:text-void"
            >
              {it.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
