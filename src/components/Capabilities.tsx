import { capabilities } from '../data/capabilities'

const pad = (value: number) => String(value).padStart(2, '0')

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-18 py-[var(--section-y)] max-sm:py-16"
      aria-labelledby="capabilities-title"
    >
      <div className="container-page">
        <header className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-8 border-b border-rule-strong pb-[1.1rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-4">
          <span className="font-mono text-meta tracking-[0.08em] text-accent">02</span>
          <h2 id="capabilities-title" className="text-h2 font-semibold tracking-[-0.03em] text-balance">
            能力
          </h2>
          <span className="text-right font-mono text-meta tracking-[0.08em] text-ink-2 uppercase max-md:hidden">
            Capabilities
          </span>
        </header>

        <p className="mt-[1.1rem] ml-[5.5rem] max-w-[52ch] text-body leading-[1.75] text-ink-2 text-pretty max-md:ml-14">
          五组能力，每组都指回经历或作品里的具体位置。
        </p>

        <ul className="mt-7 border-t border-rule-strong">
          {capabilities.map((capability, index) => (
            <li
              className="grid grid-cols-[3.5rem_13rem_minmax(0,1fr)] gap-[clamp(1rem,2.5vw,2rem)] border-b border-rule py-[clamp(1.5rem,3vw,2.25rem)] max-lg:grid-cols-[3.5rem_minmax(0,1fr)] max-md:grid-cols-[2.5rem_minmax(0,1fr)]"
              key={capability.title}
            >
              <span className="font-mono text-meta tracking-[0.06em] text-ink-3">{pad(index + 1)}</span>
              <div className="max-lg:col-start-2">
                <h3 className="text-h3 font-semibold tracking-[-0.02em]">{capability.title}</h3>
                <p className="mt-[0.35rem] text-small leading-[1.65] text-ink-2">{capability.positioning}</p>
              </div>
              <div className="min-w-0 max-lg:col-start-2">
                <ul className="max-w-[62ch] space-y-[0.3rem] text-small leading-[1.7] text-ink-2">
                  {capability.points.map((point) => (
                    <li className="flex items-start gap-[0.55rem]" key={point}>
                      <span
                        className="mt-[0.68rem] block size-[0.25rem] shrink-0 rounded-full bg-accent/70"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-[0.7rem] gap-y-[0.3rem] font-mono text-meta tracking-[0.03em] text-ink-3">
                  <span>证据</span>
                  {capability.evidence.map((ref, refIndex) => (
                    <span className="inline-flex items-baseline gap-[0.7rem]" key={ref.href + ref.label}>
                      {refIndex > 0 ? (
                        <span aria-hidden="true" className="text-ink-3">
                          ·
                        </span>
                      ) : null}
                      <a
                        className="border-b border-transparent text-ink-2 transition-colors hover:border-accent hover:text-accent"
                        href={ref.href}
                      >
                        {ref.label}
                      </a>
                    </span>
                  ))}
                  <span aria-hidden="true">/</span>
                  <span className="text-ink-2">{capability.tech.join(' · ')}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}