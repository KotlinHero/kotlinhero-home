import { profile } from '../data/profile'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <header className="section-head">
          <span className="section-num">02</span>
          <h2 id="skills-title" className="section-title">
            技能
          </h2>
          <span className="section-label">Agent skills</span>
        </header>

        <p className="section-intro">
          把官方文档蒸馏成 SKILL.md + references：Agent 平时只加载目录，需要的时候再精确读某一篇。
          目前覆盖 Kotlin 生态、Web 前端和编码工具链。
        </p>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <div>
                <div className="skill-group-head">
                  <h3 className="skill-group-title">{group.title}</h3>
                  <span className="skill-group-count">{group.items.length} 个</span>
                </div>
                <p className="skill-group-hint">{group.hint}</p>
              </div>
              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li key={skill.repo}>
                    <a
                      className="skill-item"
                      href={profile.links.github + '/' + skill.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-desc">{skill.description}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
