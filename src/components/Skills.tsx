import { profile } from '../data/profile'
import { skillGroups, type SkillGroup } from '../data/skills'
import { ArrowUpRightIcon } from './Icons'

function SkillGroupCard({ group }: { group: SkillGroup }) {
  return (
    <article className="skill-group" data-reveal>
      <div className="skill-group-head">
        <h3 className="skill-group-title">{group.title}</h3>
        <span className="skill-count">{group.items.length} 个</span>
      </div>
      <p className="skill-group-hint">{group.hint}</p>
      <ul className="skill-list">
        {group.items.map((skill) => (
          <li key={skill.repo}>
            <a
              className="skill-item"
              href={profile.links.github + '/' + skill.repo}
              target="_blank"
              rel="noreferrer"
            >
              <span className="skill-name">
                {skill.name}
                <ArrowUpRightIcon className="icon" />
              </span>
              <span className="skill-desc">{skill.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  )
}

export function Skills() {
  const [primary, ...rest] = skillGroups

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">// agent skills</p>
          <h2 id="skills-title" className="section-title">
            给 AI Agent 的知识包
          </h2>
          <p className="section-desc">
            把官方文档蒸馏成 SKILL.md + references：Agent 平时只加载目录，需要的时候再精确读某一篇。
            目前覆盖 Kotlin 生态、Web 前端和编码工具链。
          </p>
        </div>

        <div className="skills-grid">
          <SkillGroupCard group={primary} />
          <div className="skills-column">
            {rest.map((group) => (
              <SkillGroupCard group={group} key={group.title} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
