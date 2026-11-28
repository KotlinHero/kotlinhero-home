import { profile } from '../data/profile'

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-kicker">
          <span>04 / 联系</span>
          <span>Contact</span>
        </div>

        <h2 id="contact-title" className="contact-title">
          聊聊。
        </h2>

        <div className="contact-body">
          <p className="contact-text">
            有想法，或者想一起写点东西？我平时在 GitHub 上最活跃：提{'\u00A0'}issue、开 discussion，
            或者直接提{'\u00A0'}PR 都能找到我。
          </p>
          <div className="contact-links">
            <a
              className="contact-link"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>github.com/{profile.handle}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="contact-link"
              href={profile.links.github + '?tab=repositories'}
              target="_blank"
              rel="noreferrer"
            >
              <span>全部仓库</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
