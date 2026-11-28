import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">// about</p>
          <h2 id="about-title" className="section-title">
            关于我
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-bio" data-reveal>
            <img
              className="avatar"
              src={profile.links.avatar}
              alt={profile.name + ' 的 GitHub 头像'}
              width="88"
              height="88"
              referrerPolicy="no-referrer"
            />
            <div>
              {profile.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 12)}>{paragraph}</p>
              ))}
              <p className="about-now">
                <span className="about-now-dot" aria-hidden="true" />
                {profile.now}
              </p>
            </div>
          </div>

          <dl className="about-info" data-reveal>
            <div>
              <dt>坐标</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>教育</dt>
              <dd>{profile.education}</dd>
            </div>
            <div>
              <dt>常用语言</dt>
              <dd className="lang-list">
                {profile.languages.map((language) => (
                  <span className="lang" key={language.name}>
                    <span
                      className="lang-dot"
                      style={{ backgroundColor: language.color }}
                      aria-hidden="true"
                    />
                    {language.name}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>关注方向</dt>
              <dd>{profile.focus.join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
