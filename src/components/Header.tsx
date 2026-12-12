import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { MoonIcon, SunIcon } from './Icons'

const NAV = [
  { id: 'top', num: '00', label: '首页' },
  { id: 'experience', num: '01', label: '经历' },
  { id: 'capabilities', num: '02', label: '能力' },
  { id: 'works', num: '03', label: '作品' },
  { id: 'about', num: '04', label: '关于' },
] as const

const SECTION_IDS = NAV.map((item) => item.id)

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const nextTheme = theme === 'dark' ? '浅色' : '深色'

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-rule bg-paper">
      <div className="container-page flex h-full items-center justify-between gap-5 max-md:gap-3">
        <a
          className="inline-flex items-center gap-[0.6rem] text-[1.0625rem] font-semibold tracking-[-0.02em] max-sm:text-[0.9375rem]"
          href="#top"
          aria-label="回到首页"
        >
          <span className="block size-2 shrink-0 bg-accent" aria-hidden="true" />
          {profile.handle}
        </a>

        <nav
          className="ml-auto flex items-center gap-[clamp(0.75rem,2.2vw,1.75rem)] max-md:gap-[0.35rem]"
          aria-label="主导航"
        >
          {NAV.map((item) => {
            const isActive = active === item.id

            return (
              <a
                key={item.id}
                className={
                  'inline-flex items-baseline gap-[0.4rem] border-b py-[0.35rem] font-mono text-meta tracking-[0.04em] transition-colors max-md:whitespace-nowrap max-md:px-[0.3rem] max-md:py-2 max-md:text-[0.6875rem] ' +
                  (isActive
                    ? 'border-accent text-ink'
                    : 'border-transparent text-ink-2 hover:text-ink')
                }
                href={'#' + item.id}
                aria-current={isActive ? 'true' : undefined}
              >
                <span
                  className={
                    'text-[0.6875rem] max-md:hidden ' + (isActive ? 'text-accent' : 'text-ink-3')
                  }
                  aria-hidden="true"
                >
                  {item.num}
                </span>
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-[0.9rem]">
          <button
            type="button"
            className="grid size-8 cursor-pointer place-items-center border-0 bg-transparent p-0 text-ink-2 transition-colors hover:text-ink"
            onClick={toggleTheme}
            aria-label={'切换到' + nextTheme + '主题'}
            title={'切换到' + nextTheme + '主题'}
          >
            {theme === 'dark' ? (
              <SunIcon className="size-[1.05rem]" />
            ) : (
              <MoonIcon className="size-[1.05rem]" />
            )}
          </button>
          <a
            className="border-b border-transparent font-mono text-meta tracking-[0.04em] text-ink-2 transition-colors hover:border-accent hover:text-ink max-md:hidden"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 主页（新窗口打开）"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </header>
  )
}
