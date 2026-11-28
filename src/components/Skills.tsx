import { profile } from '../data/profile'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-18 py-[var(--section-y)] max-sm:py-16"
      aria-labelledby="skills-title"
    >
      <div className="container-page">
        <header className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-8 border-b border-rule-strong pb-[1.1rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-4">
          <span className="font-mono text-meta tracking-[0.08em] text-accent">02</span>
          <h2 id="skills-title" className="text-h2 font-semibold tracking-[-0.03em] text-balance">
            技能
          </h2>
          <span className="text-right font-mono text-meta tracking-[0.08em] text-ink-2 uppercase max-md:hidden">
            Agent skills
          </span>
        </header>

        <p className="mt-[1.1rem] ml-[5.5rem] max-w-[52ch] text-body leading-[1.75] text-ink-2 text-pretty max-md:ml-14">
          把官方文档蒸馏成 SKILL.md + references：Agent 平时只加载目录，需要的时候再精确读某一篇。
          目前覆盖 Kotlin 生态、Web 前端和编码工具链。
        </p>

        <div className="mt-5 border-t border-rule-strong">
          {skillGroups.map((group) => (
            <article
              className="grid grid-cols-[13rem_minmax(0,1fr)] gap-[clamp(1.25rem,3vw,3rem)] border-b border-rule py-[clamp(1.5rem,3vw,2.25rem)] max-2xl:grid-cols-[14rem_minmax(0,1fr)] max-lg:grid-cols-1 max-lg:gap-[0.85rem]"
              key={group.title}
            >
              <div>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-h3 font-semibold tracking-[-0.02em]">{group.title}</h3>
                  <span className="font-mono text-meta text-ink-2">{group.items.length} 个</span>
                </div>
                <p className="mt-[0.35rem] text-small text-ink-2">{group.hint}</p>
              </div>
              <ul className="grid grid-cols-2 gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-[0.15rem] max-lg:grid-cols-1">
                {group.items.map((skill) => (
                  <li key={skill.repo}>
                    <a
                      className="group block py-[0.35rem]"
                      href={profile.links.github + '/' + skill.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="inline-flex items-baseline gap-2 border-b border-transparent font-mono text-small text-ink transition-colors group-hover:border-accent group-hover:text-accent">
                        {skill.name}
                      </span>
                      <span className="mt-[0.15rem] block text-[0.8125rem] leading-[1.6] text-ink-2">
                        {skill.description}
                      </span>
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
