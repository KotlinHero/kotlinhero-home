import { profile } from '../data/profile'
import { stack } from '../data/stack'
import { keepTerms } from '../lib/keepTerms'

/** 简介里不希望被拆开的词。 */
const ABOUT_TERMS = [
  '工业互联网',
  'Spring Boot',
  'Kotlin',
  'Go',
  'MIS',
  'AI 视觉',
  '内网隧道门户',
  '多模块模板',
  'AI Agent',
]

const factLabel = 'font-mono text-meta tracking-[0.06em] text-ink-2 uppercase'
const factValue = 'text-small leading-[1.6]'

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-18 py-[var(--section-y)] max-sm:py-16"
      aria-labelledby="about-title"
    >
      <div className="container-page">
        <header className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-8 border-b border-rule-strong pb-[1.1rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-4">
          <span className="font-mono text-meta tracking-[0.08em] text-accent">03</span>
          <h2 id="about-title" className="text-h2 font-semibold tracking-[-0.03em] text-balance">
            关于
          </h2>
          <span className="text-right font-mono text-meta tracking-[0.08em] text-ink-2 uppercase max-md:hidden">
            Profile
          </span>
        </header>

        <div className="mt-[clamp(1.75rem,3.5vw,2.75rem)] grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-[clamp(1.75rem,4vw,4rem)] max-xl:grid-cols-1">
          <div>
            {profile.intro.map((paragraph) => (
              <p
                className="max-w-[40rem] text-lede leading-[1.68] tracking-[-0.01em] text-balance [&+&]:mt-4 [&+&]:text-ink-2"
                key={paragraph.slice(0, 12)}
              >
                {keepTerms(paragraph, ABOUT_TERMS)}
              </p>
            ))}
            <p className="mt-6 flex items-start gap-[0.6rem] border-t border-rule pt-4 text-small text-ink-2">
              <span
                className="mt-[0.55rem] block size-[0.4rem] shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              {profile.now}
            </p>
          </div>

          <div className="flex flex-col gap-7">
            <figure className="flex items-center gap-4">
              <img
                className="size-[5.5rem] shrink-0 border border-rule-strong object-cover mix-blend-multiply [filter:grayscale(1)_contrast(1.08)] dark:mix-blend-screen dark:[filter:invert(1)_grayscale(1)_contrast(1.05)]"
                src={profile.links.avatar}
                alt={profile.name + ' 的 GitHub 头像'}
                width="88"
                height="88"
                referrerPolicy="no-referrer"
              />
              <figcaption className="font-mono text-meta leading-[1.6] tracking-[0.03em] text-ink-2">
                <strong className="block font-medium text-ink">@{profile.handle}</strong>
                github.com/{profile.handle}
              </figcaption>
            </figure>

            <dl className="border-t border-rule-strong">
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-[0.8rem]">
                <dt className={factLabel}>坐标</dt>
                <dd className={factValue}>{profile.location}</dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-[0.8rem]">
                <dt className={factLabel}>工龄</dt>
                <dd className={factValue}>{profile.tenure}</dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-[0.8rem]">
                <dt className={factLabel}>领域</dt>
                <dd className={factValue}>{profile.domain}</dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-[0.8rem]">
                <dt className={factLabel}>常用语言</dt>
                <dd className={factValue + ' flex flex-wrap gap-x-[0.85rem] gap-y-1'}>
                  {profile.languages.map((language) => (
                    <span className="inline-flex items-center gap-[0.4rem]" key={language.name}>
                      <span
                        className="block size-[0.4rem] shrink-0 rounded-full"
                        style={{ backgroundColor: language.color }}
                        aria-hidden="true"
                      />
                      {language.name}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-[0.8rem]">
                <dt className={factLabel}>关注方向</dt>
                <dd className={factValue}>{profile.focus.join(' · ')}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-[clamp(2rem,4vw,3rem)]">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule-strong pb-[0.8rem]">
            <h3 className="text-h3 font-semibold tracking-[-0.02em]">技术栈</h3>
            <span className="font-mono text-meta tracking-[0.06em] text-ink-2 uppercase">Stack</span>
          </div>
          <dl>
            {stack.map((group) => (
              <div
                className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-rule py-[0.8rem] max-md:grid-cols-[5.5rem_minmax(0,1fr)]"
                key={group.title}
              >
                <dt className={factLabel}>{group.title}</dt>
                <dd className={factValue + ' flex flex-wrap gap-x-[0.9rem] gap-y-[0.2rem]'}>
                  {group.items.map((item) => (
                    <span
                      className="after:ml-[0.9rem] after:text-ink-3 after:content-['·'] last:after:content-none"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
