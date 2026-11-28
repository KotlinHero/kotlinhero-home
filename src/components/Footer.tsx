import { profile } from '../data/profile'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {YEAR} {profile.handle} · {profile.name}
        </p>
        <p>Vite + React 手写，没有模板引擎</p>
        <p>
          <a href={profile.links.siteRepo} target="_blank" rel="noreferrer">
            本站源码 ↗
          </a>
        </p>
      </div>
    </footer>
  )
}
