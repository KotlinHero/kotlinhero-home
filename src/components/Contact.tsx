import { profile } from '../data/profile'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-card" data-reveal>
          <div className="contact-copy">
            <p className="eyebrow">// contact</p>
            <h2 id="contact-title" className="section-title">
              有想法，或者想一起写点东西？
            </h2>
            <p className="section-desc">
              我平时在 GitHub 上最活跃：提 issue、开 discussion，或者直接给某个仓库提 PR 都能找到我。
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon className="icon" />
              在 GitHub 找到我
            </a>
            <a className="button button-ghost" href="#projects">
              看看项目
              <ArrowUpRightIcon className="icon" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
