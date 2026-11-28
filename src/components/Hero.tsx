import { profile } from '../data/profile'
import { skillCount } from '../data/skills'
import { keepTerms } from '../lib/keepTerms'

const stackLine = profile.languages.map((language) => language.name).join(' · ')

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner container">
        <div className="hero-meta">
          <span>
            档案 <strong>001</strong> — KotlinHero
          </span>
          <span>
            {profile.location} · {profile.coordinates}
          </span>
          <span>GitHub 自 {profile.since}</span>
        </div>

        <h1 id="hero-title" className="hero-name">
          <span className="hero-line">
            <span className="hero-word">JAVA</span>
          </span>
          <span className="hero-line hero-line--cn">
            <span className="hero-word">神秘高手</span>
          </span>
        </h1>

        <div className="hero-foot">
          <div>
            <p className="hero-statement">{keepTerms(profile.tagline, ['写给', 'AI Agent'])}</p>
            <span className="hero-handle">@{profile.handle} — {profile.role}</span>
          </div>
          <a className="hero-cta" href="#projects">
            查看项目 <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>{stackLine}</span>
          <span>
            {profile.publicRepos} repos / {skillCount} skills
          </span>
        </div>
      </div>
    </section>
  )
}
