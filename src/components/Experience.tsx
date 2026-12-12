import { experience } from '../data/experience'

const pad = (value: number) => String(value).padStart(2, '0')

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-18 py-[var(--section-y)] max-sm:py-16"
      aria-labelledby="experience-title"
    >
      <div className="container-page">
        <header className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-8 border-b border-rule-strong pb-[1.1rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-4">
          <span className="font-mono text-meta tracking-[0.08em] text-accent">01</span>
          <h2 id="experience-title" className="text-h2 font-semibold tracking-[-0.03em] text-balance">
            经历
          </h2>
          <span className="text-right font-mono text-meta tracking-[0.08em] text-ink-2 uppercase max-md:hidden">
            Experience
          </span>
        </header>

        <p className="mt-[1.1rem] ml-[5.5rem] max-w-[52ch] text-body leading-[1.75] text-ink-2 text-pretty max-md:ml-14">
          工业互联网与视频物联两条线：做后端、平台产品，也跑现场交付。
        </p>

        <ol className="mt-7 border-t border-rule-strong">
          {experience.map((item, index) => (
            <li
              className="grid scroll-mt-24 grid-cols-[3.5rem_minmax(0,1fr)] gap-[clamp(1rem,2.5vw,2rem)] border-b border-rule py-[clamp(1.15rem,2.4vw,1.75rem)] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-[0.9rem]"
              id={item.id}
              key={item.id}
            >
              <span className="font-mono text-meta tracking-[0.06em] text-ink-3">{pad(index + 1)}</span>
              <div className="min-w-0">
                <span className="block font-mono text-meta tracking-[0.03em] text-ink-2">
                  {item.period}
                </span>
                <h3 className="mt-[0.3rem] text-h3 font-semibold tracking-[-0.02em]">{item.org}</h3>
                <p className="mt-[0.15rem] font-mono text-small tracking-[0.02em] text-ink-2">
                  {item.role}
                </p>
                {item.summary ? (
                  <p className="mt-[0.5rem] max-w-[62ch] text-small leading-[1.7] text-ink-2">
                    {item.summary}
                  </p>
                ) : null}
                {item.points?.length ? (
                  <ul className="mt-[0.5rem] max-w-[62ch] space-y-[0.25rem] text-small leading-[1.7] text-ink-2">
                    {item.points.map((point) => (
                      <li className="flex items-start gap-[0.55rem]" key={point}>
                        <span
                          className="mt-[0.68rem] block size-[0.25rem] shrink-0 rounded-full bg-accent/70"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.keywords?.length ? (
                  <p className="mt-3 font-mono text-meta tracking-[0.03em] text-ink-2">
                    {item.keywords.join(' · ')}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}