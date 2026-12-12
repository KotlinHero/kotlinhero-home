import { profile } from '../data/profile'

const contactLink =
  'inline-flex items-baseline gap-2 border-b border-invert-rule font-mono text-small tracking-[0.03em] transition-colors hover:border-accent hover:text-accent'

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-18 bg-invert py-[clamp(4rem,9vw,7rem)] text-invert-text"
      aria-labelledby="contact-title"
    >
      <div className="container-page">
        <div className="flex justify-between gap-4 border-b border-invert-rule pb-4 font-mono text-meta tracking-[0.08em] text-invert-muted uppercase">
          <span>04 / 联系</span>
          <span>Contact</span>
        </div>

        <h2
          id="contact-title"
          className="mt-[clamp(1.5rem,4vw,2.5rem)] text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.035em]"
        >
          聊聊。
        </h2>

        <div className="mt-[clamp(1.5rem,3vw,2.25rem)] grid grid-cols-[minmax(0,1fr)_auto] items-end gap-8 max-lg:grid-cols-1">
          <p className="max-w-[44ch] text-body leading-[1.75] text-invert-muted text-pretty">
            有想法，或者想一起写点东西？我平时在 GitHub 上最活跃：提{'\u00A0'}issue、开 discussion，
            或者直接提{'\u00A0'}PR 都能找到我。
          </p>
          <div className="flex flex-col items-start gap-[0.4rem]">
            <a className={contactLink} href={profile.links.github} target="_blank" rel="noreferrer">
              <span>github.com/{profile.handle}</span>
              <span className="text-[0.95rem]" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              className={contactLink}
              href={profile.links.github + '?tab=repositories'}
              target="_blank"
              rel="noreferrer"
            >
              <span>全部仓库</span>
              <span className="text-[0.95rem]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
