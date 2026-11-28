import { profile } from '../data/profile'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-rule pt-6 pb-8">
      <div className="container-page flex flex-wrap justify-between gap-x-8 gap-y-2 font-mono text-meta tracking-[0.04em] text-ink-2">
        <p>
          © {YEAR} {profile.handle} · {profile.name}
        </p>
        <p>Vite + React + Tailwind 手写，没有 UI 组件库</p>
        <p>
          <a
            className="border-b border-transparent transition-colors hover:border-accent hover:text-ink"
            href={profile.links.siteRepo}
            target="_blank"
            rel="noreferrer"
          >
            本站源码 ↗
          </a>
        </p>
      </div>
    </footer>
  )
}
