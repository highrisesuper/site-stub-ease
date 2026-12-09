import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { sogEase } from '../data/sogEase.js'

// Annotated SOG-EASE™ rendering: numbered hotspots on the image, matching list beside it.
// Hover / tap a number (or a list item) to highlight the pair.
export default function SogEaseSpotlight({ showCta = true }) {
  const [active, setActive] = useState(null)
  const d = sogEase
  return (
    <div className="hud-frame border border-steel-line bg-steel-panel/40">
      <div className="grid gap-0 lg:grid-cols-[1.05fr_1fr]">
        <Reveal direction="right" className="relative">
          <div className="relative overflow-hidden bg-void">
            <img src={d.image} alt={d.imageAlt} className="block h-auto w-full" loading="lazy" />
            {d.features.map((f) => (
              <button
                key={f.n}
                type="button"
                data-cursor-hover
                aria-label={`${f.n}. ${f.title}`}
                onMouseEnter={() => setActive(f.n)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(f.n)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((a) => (a === f.n ? null : f.n))}
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
                className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-mono text-sm font-semibold shadow-signal transition-all ${
                  active === f.n
                    ? 'scale-125 border-steel-bright bg-steel-bright text-void'
                    : 'border-signal bg-void/80 text-signal'
                }`}
              >
                {f.n}
              </button>
            ))}
          </div>
          <p className="mono-label px-5 py-3 text-[10px] text-steel-soft">{d.caption}</p>
        </Reveal>

        <Reveal direction="left" delay={0.1} className="flex flex-col p-6 md:p-10">
          <div className="mono-label text-xs text-signal">{d.eyebrow}</div>
          <h3 className="mt-3 font-display text-2xl font-semibold text-steel-bright md:text-3xl">{d.title}</h3>
          <p className="mt-4 text-steel-soft">{d.lead}</p>

          <ol className="mt-6 space-y-3">
            {d.features.map((f) => (
              <li
                key={f.n}
                onMouseEnter={() => setActive(f.n)}
                onMouseLeave={() => setActive(null)}
                className={`flex gap-4 border-l-2 py-1 pl-4 transition-colors ${
                  active === f.n ? 'border-signal' : 'border-steel-line'
                }`}
              >
                <span className="font-mono text-sm font-semibold text-signal">{String(f.n).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display font-semibold text-steel-bright">{f.title}</span>
                  <span className="block text-sm text-steel-soft">{f.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 border border-signal/60 bg-signal/5 p-5">
            <div className="font-display font-semibold text-steel-bright">{d.notReplacement.title}</div>
            <p className="mt-1 text-sm text-steel-soft">{d.notReplacement.body}</p>
          </div>

          {showCta && (
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products/sog-ease"
                data-cursor-hover
                className="mono-label bg-signal px-7 py-4 text-xs text-void transition-transform hover:scale-[1.02]"
              >
                View SOG-EASE™ →
              </Link>
              <Link
                to={d.cta.to}
                data-cursor-hover
                className="mono-label border border-signal px-7 py-4 text-xs text-signal hover:bg-signal hover:text-void"
              >
                {d.cta.label}
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </div>
  )
}
