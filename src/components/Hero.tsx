import { profile } from '../data/profile'
import { skillCount } from '../data/skills'
import { keepTerms } from '../lib/keepTerms'

const stackLine = profile.languages.map((language) => language.name).join(' · ')

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-19 flex-col overflow-hidden border-b border-rule pt-[clamp(1.75rem,4vh,3rem)] max-lg:min-h-0 max-lg:pb-5"
      aria-labelledby="hero-title"
    >
      <div className="container-page flex flex-1 flex-col">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-[0.4rem] font-mono text-meta tracking-[0.05em] text-ink-2 uppercase">
          <span>
            档案 <strong className="font-medium text-ink">001</strong> — KotlinHero
          </span>
          <span>
            {profile.location} · {profile.coordinates}
          </span>
          <span>GitHub 自 {profile.since}</span>
        </div>

        <h1
          id="hero-title"
          className="mt-[clamp(1.75rem,5vh,3.5rem)] text-[clamp(3.25rem,21vw,19rem)] leading-[0.9] font-semibold tracking-[-0.025em] max-sm:text-[clamp(2.75rem,19.5vw,6rem)]"
        >
          <span className="flex items-end justify-between gap-8 overflow-hidden py-[0.02em]">
            <span className="block animate-hero-rise whitespace-nowrap">JAVA</span>
          </span>
          <span className="mt-[0.015em] flex items-end justify-between gap-8 overflow-hidden py-[0.02em]">
            <span className="block animate-hero-rise font-bold tracking-[-0.01em] whitespace-nowrap [animation-delay:0.1s]">
              神秘高手
            </span>
          </span>
        </h1>

        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-8 border-t border-rule-strong pt-5 max-lg:mt-[clamp(2rem,8vw,3rem)] max-lg:grid-cols-1 max-lg:gap-5">
          <div>
            <p className="max-w-[40rem] text-lede leading-[1.55] tracking-[-0.01em] text-balance">
              {keepTerms(profile.tagline, ['写给', 'AI Agent'])}
            </p>
            <span className="mt-[0.6rem] block font-mono text-small tracking-[0.02em] text-ink-2 max-sm:text-meta">
              @{profile.handle} — {profile.role}
            </span>
          </div>
          <a
            className="group inline-flex items-baseline gap-[0.6rem] border-b-2 border-ink pb-1 font-mono text-[1.0625rem] tracking-[0.02em] whitespace-nowrap text-ink transition-colors hover:border-accent hover:text-accent"
            href="#projects"
          >
            查看项目{' '}
            <span
              className="inline-block transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 pt-4 pb-[1.15rem] font-mono text-meta tracking-[0.06em] text-ink-2 uppercase max-md:text-[0.6875rem]">
          <span>{stackLine}</span>
          <span>
            {profile.publicRepos} repos / {skillCount} skills
          </span>
        </div>
      </div>
    </section>
  )
}
