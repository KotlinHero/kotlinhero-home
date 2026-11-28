import { profile } from '../data/profile'
import { keepTerms } from '../lib/keepTerms'

/** 简介里不希望被拆开的词。 */
const ABOUT_TERMS = [
  'Spring Boot',
  'Kotlin Multiplatform',
  'Agent Skills',
  'Compose',
  'Gradle',
  'Kotlin',
  '开箱即用',
  '多模块模板',
  '按需加载',
  '蒸馏成',
]

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <header className="section-head">
          <span className="section-num">03</span>
          <h2 id="about-title" className="section-title">
            关于
          </h2>
          <span className="section-label">Profile</span>
        </header>

        <div className="about-grid">
          <div>
            {profile.intro.map((paragraph) => (
              <p className="about-lede" key={paragraph.slice(0, 12)}>
                {keepTerms(paragraph, ABOUT_TERMS)}
              </p>
            ))}
            <p className="about-now">
              <span className="about-now-dot" aria-hidden="true" />
              {profile.now}
            </p>
          </div>

          <div className="about-aside">
            <figure className="stamp">
              <img
                className="stamp-img"
                src={profile.links.avatar}
                alt={profile.name + ' 的 GitHub 头像'}
                width="88"
                height="88"
                referrerPolicy="no-referrer"
              />
              <figcaption>
                <strong>@{profile.handle}</strong>
                github.com/{profile.handle}
              </figcaption>
            </figure>

            <dl className="about-facts">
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
                <dd className="fact-langs">
                  {profile.languages.map((language) => (
                    <span className="fact-lang" key={language.name}>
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
      </div>
    </section>
  )
}
