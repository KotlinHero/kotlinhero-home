import { useState } from 'react'
import { projectCategories, projects, type ProjectCategory } from '../data/projects'
import { profile } from '../data/profile'

type Filter = ProjectCategory | '全部'

const pad = (value: number) => String(value).padStart(2, '0')
/** 档案号按固定顺序，筛选后不重新编号 */
const archiveNo = (repo: string) => pad(projects.findIndex((project) => project.repo === repo) + 1)

export function Projects() {
  const [filter, setFilter] = useState<Filter>('全部')

  const visible =
    filter === '全部' ? projects : projects.filter((project) => project.category === filter)

  const countOf = (category: Filter) =>
    category === '全部'
      ? projects.length
      : projects.filter((project) => project.category === category).length

  const unlisted = profile.publicRepos - projects.length

  return (
    <section
      id="projects"
      className="scroll-mt-18 py-[var(--section-y)] max-sm:py-16"
      aria-labelledby="projects-title"
    >
      <div className="container-page">
        <header className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-8 border-b border-rule-strong pb-[1.1rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-4">
          <span className="font-mono text-meta tracking-[0.08em] text-accent">01</span>
          <h2 id="projects-title" className="text-h2 font-semibold tracking-[-0.03em] text-balance">
            项目
          </h2>
          <span className="text-right font-mono text-meta tracking-[0.08em] text-ink-2 uppercase max-md:hidden">
            Selected works
          </span>
        </header>

        <p className="mt-[1.1rem] ml-[5.5rem] max-w-[52ch] text-body leading-[1.75] text-ink-2 text-pretty max-md:ml-14">
          模板、桌面工具，和一套把内网系统发布出去的门户。每个仓库都能直接 clone 下来跑，README 里写清了怎么用。
        </p>

        <div
          className="mt-7 flex flex-wrap items-baseline gap-x-[clamp(1rem,2.5vw,2rem)] gap-y-[0.35rem]"
          role="group"
          aria-label="按类型筛选项目"
        >
          {projectCategories.map((category) => {
            const isActive = filter === category

            return (
              <button
                key={category}
                type="button"
                className={
                  'inline-flex cursor-pointer items-baseline gap-[0.4rem] border-b py-[0.3rem] font-mono text-small tracking-[0.03em] transition-colors ' +
                  (isActive ? 'border-accent text-ink' : 'border-transparent text-ink-2 hover:text-ink')
                }
                aria-pressed={isActive}
                onClick={() => setFilter(category)}
              >
                {category}
                <span className={'text-meta ' + (isActive ? 'text-accent' : 'text-ink-2')}>
                  {countOf(category)}
                </span>
              </button>
            )
          })}
        </div>

        <ul className="mt-5 border-t border-rule-strong" aria-live="polite">
          {visible.map((project) => (
            <li className="border-b border-rule" key={project.repo}>
              <a
                className="group relative grid grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,15rem)_6.5rem_1.25rem] items-center gap-[clamp(1rem,2.5vw,2rem)] py-[clamp(1.15rem,2.4vw,1.75rem)] before:pointer-events-none before:absolute before:inset-0 before:bg-accent/6 before:opacity-0 before:transition-opacity before:content-[''] hover:before:opacity-100 max-2xl:grid-cols-[3rem_minmax(0,1fr)_6.5rem_1.25rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] max-md:items-start max-md:gap-[0.9rem]"
                href={profile.links.github + '/' + project.repo}
                target="_blank"
                rel="noreferrer"
              >
                <span className="relative font-mono text-meta tracking-[0.06em] text-ink-3">
                  {archiveNo(project.repo)}
                </span>
                <span className="relative min-w-0">
                  <span className="block text-[clamp(1.15rem,1.9vw,1.45rem)] font-semibold tracking-[-0.02em] transition-[transform,color] group-hover:translate-x-[0.35rem] group-hover:text-accent">
                    {project.title}
                  </span>
                  <span className="mt-[0.45rem] block max-w-[62ch] text-small leading-[1.7] text-ink-2 max-md:text-[0.875rem]">
                    {project.description}
                  </span>
                </span>
                <span className="relative flex flex-wrap gap-x-[0.6rem] gap-y-[0.2rem] font-mono text-meta leading-[1.6] text-ink-2 max-2xl:hidden">
                  {project.tags.map((tag) => (
                    <span
                      className="after:ml-[0.6rem] after:text-ink-3 after:content-['·'] last:after:content-none"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="relative inline-flex items-center gap-[0.45rem] font-mono text-meta whitespace-nowrap text-ink-2 max-md:hidden">
                  <span
                    className="size-[0.4rem] shrink-0 rounded-full"
                    style={{ backgroundColor: project.languageColor }}
                    aria-hidden="true"
                  />
                  {project.language}
                </span>
                <span
                  className="relative text-[1.05rem] leading-none text-ink-3 transition-[transform,color] group-hover:translate-x-[0.15rem] group-hover:-translate-y-[0.15rem] group-hover:text-accent max-md:pt-[0.2rem]"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        {unlisted > 0 && filter === '全部' ? (
          <p className="mt-6 font-mono text-meta tracking-[0.03em] text-ink-2">
            全部 {profile.publicRepos} 个公开仓库，这里挑了 {projects.length} 个；其余是{profile.unlistedNote}，去{' '}
            <a
              className="border-b border-rule-strong text-ink transition-colors hover:border-accent hover:text-accent"
              href={profile.links.github + '?tab=repositories'}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>{' '}
            上翻。
          </p>
        ) : null}
      </div>
    </section>
  )
}
