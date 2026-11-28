import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { GitHubIcon, MoonIcon, SunIcon } from './Icons'

const NAV = [
  { id: 'top', label: '首页' },
  { id: 'projects', label: '项目' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: '关于' },
  { id: 'contact', label: '联系' },
] as const

const SECTION_IDS = NAV.map((item) => item.id)

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const nextTheme = theme === 'dark' ? '浅色' : '深色'

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="回到首页">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span className="brand-name">{profile.handle}</span>
        </a>

        <nav className="nav" aria-label="主导航">
          {NAV.map((item) => (
            <a
              key={item.id}
              className={'nav-link' + (active === item.id ? ' is-active' : '')}
              href={'#' + item.id}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={'切换到' + nextTheme + '主题'}
            title={'切换到' + nextTheme + '主题'}
          >
            {theme === 'dark' ? <SunIcon className="icon" /> : <MoonIcon className="icon" />}
          </button>
          <a
            className="icon-button"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 主页（新窗口打开）"
            title="GitHub"
          >
            <GitHubIcon className="icon" />
          </a>
        </div>
      </div>
    </header>
  )
}
