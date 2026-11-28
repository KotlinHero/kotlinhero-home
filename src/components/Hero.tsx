import { profile } from '../data/profile'
import { skillCount } from '../data/skills'
import { ArrowDownIcon, GitHubIcon } from './Icons'

const stackLine = profile.languages.map((language) => language.name).join(' · ')

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="pulse" aria-hidden="true" />
              {profile.role} · {profile.location}
            </p>
            <h1 id="hero-title" className="hero-title">
              {profile.name}
              <span className="hero-handle">@{profile.handle}</span>
            </h1>
            <p className="hero-tagline">{profile.tagline}</p>
            <p className="hero-intro">{profile.intro[1]}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                看看项目
                <ArrowDownIcon className="icon" />
              </a>
              <a
                className="button button-ghost"
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon className="icon" />
                GitHub
              </a>
            </div>
          </div>

          <aside className="terminal" aria-label="终端风格的个人信息卡片" data-reveal>
            <div className="terminal-bar">
              <span className="dot dot-red" aria-hidden="true" />
              <span className="dot dot-yellow" aria-hidden="true" />
              <span className="dot dot-green" aria-hidden="true" />
              <span className="terminal-title">kotlinhero@dev — zsh</span>
            </div>
            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> whoami
              </p>
              <p className="out">
                {profile.name} · {profile.role}
              </p>
              <p>
                <span className="prompt">$</span> cat stack.txt
              </p>
              <p className="out">{stackLine}</p>
              <p>
                <span className="prompt">$</span> ls ~/projects
              </p>
              <p className="out">
                <span className="dir">springboot-templates/</span>
                <span className="dir">compose-desktop/</span>
                <span className="dir">agent-skills/</span>
              </p>
              <p>
                <span className="prompt">$</span> <span className="cursor" aria-hidden="true">▌</span>
              </p>
            </div>
          </aside>
        </div>

        <dl className="stats" data-reveal>
          <div className="stat">
            <dt>公开仓库</dt>
            <dd>{profile.publicRepos}</dd>
          </div>
          <div className="stat">
            <dt>Agent Skills</dt>
            <dd>{skillCount}</dd>
          </div>
          <div className="stat">
            <dt>常用语言</dt>
            <dd>{profile.languages.length}</dd>
          </div>
          <div className="stat">
            <dt>坐标</dt>
            <dd>杭州</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
