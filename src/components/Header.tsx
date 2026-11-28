import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { MoonIcon, SunIcon } from './Icons'

const NAV = [
  { id: 'top', num: '00', label: '首页' },
  { id: 'projects', num: '01', label: '项目' },
  { id: 'skills', num: '02', label: '技能' },
  { id: 'about', num: '03', label: '关于' },
  { id: 'contact', num: '04', label: '联系' },
] as const

const SECTION_IDS = NAV.map((item) => item.id)

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const nextTheme = theme === 'dark' ? '浅色' : '深色'

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#top" aria-label="回到首页">
          <span className="brand-mark" aria-hidden="true" />
          {profile.handle}
        </a>

        <nav className="nav" aria-label="主导航">
          {NAV.map((item) => (
            <a
              key={item.id}
              className={'nav-link' + (active === item.id ? ' is-active' : '')}
              href={'#' + item.id}
              aria-current={active === item.id ? 'true' : undefined}
            >
              <span className="nav-num" aria-hidden="true">
                {item.num}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={'切换到' + nextTheme + '主题'}
            title={'切换到' + nextTheme + '主题'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            className="tool-link"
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
