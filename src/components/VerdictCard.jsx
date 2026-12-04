import Icon from './Icon'
import { VERDICT } from '../lib/verify'

/**
 * Four verdicts, never more. Colour never carries the meaning alone: each
 * verdict states itself in words and in a drawn mark, because red and green
 * fail for colour-blind readers and the stakes here are a product someone
 * puts on their skin. Every red verdict ends in an action.
 */

const SHAPE = {
  [VERDICT.VERIFIED]: { color: 'var(--brand)', bg: 'var(--brand-tint)', icon: 'check' },
  [VERDICT.CLAIMED]:  { color: 'var(--danger)', bg: 'var(--danger-tint)', icon: 'alert' },
  [VERDICT.BANNED]:   { color: 'var(--danger)', bg: 'var(--danger-tint)', icon: 'ban' },
  [VERDICT.RECALLED]: { color: 'var(--danger)', bg: 'var(--danger-tint)', icon: 'recall' },
  [VERDICT.EARLY]:    { color: 'var(--warn)', bg: 'var(--warn-tint)', icon: 'alert' },
  [VERDICT.UNKNOWN]:  { color: 'var(--warn)', bg: 'var(--warn-tint)', icon: 'alert' },
  registered:         { color: 'var(--brand)', bg: 'var(--brand-tint)', icon: 'check' },
}

export default function VerdictCard({ verdict, headline, body, facts = [], actions, steps, bn, children, compact = false }) {
  const s = SHAPE[verdict] || SHAPE[VERDICT.UNKNOWN]
  return (
    <section className="card overflow-hidden" aria-live="polite">
      <header className="px-5 py-5" style={{ background: s.bg }}>
        <div className="flex items-start gap-3.5">
          <span
            className="shrink-0 grid place-items-center rounded-full"
            style={{ width: 40, height: 40, background: s.color, color: '#fff' }}
          >
            <Icon name={s.icon} size={21} strokeWidth={2.3} />
          </span>
          <div className="min-w-0">
            <h2
              className={`font-bn font-semibold leading-tight ${compact ? 'text-[18px]' : 'text-[21px]'}`}
              style={{ color: s.color }}
              lang="bn"
            >
              {headline}
            </h2>
            {bn && <p className="text-[13.5px] mt-1.5 leading-snug" style={{ color: s.color, opacity: 0.86 }}>{bn}</p>}
          </div>
        </div>
        {body && <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-2)] max-w-[48ch]">{body}</p>}
      </header>

      {facts.length > 0 && (
        <dl className="joined">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
              <dt className="t-label">{f.label}</dt>
              <dd className={`text-[13.5px] text-right ${f.mono ? 't-serial' : 'font-medium'}`} style={f.tone ? { color: f.tone } : undefined}>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {children}

      {steps && (
        <div className="px-5 py-4 rule-t">
          <h3 className="t-label mb-3">{steps.title}</h3>
          <ol className="space-y-2.5">
            {steps.items.map((it, i) => (
              <li key={i} className="flex gap-3 text-[13.5px] leading-snug text-[var(--text-2)]">
                <span className="shrink-0 h-5 w-5 rounded-full grid place-items-center text-[11px] font-semibold" style={{ background: 'var(--surface-3)', color: 'var(--text-3)' }}>{i + 1}</span>
                <span className="pt-0.5">{it}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {actions && <div className="px-5 py-4 rule-t flex flex-wrap gap-2.5">{actions}</div>}
    </section>
  )
}

export { SHAPE }
