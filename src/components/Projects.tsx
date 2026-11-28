import { useState } from 'react'
import { projectCategories, projects, type ProjectCategory } from '../data/projects'
import { profile } from '../data/profile'
import { ArrowUpRightIcon } from './Icons'

type Filter = ProjectCategory | '全部'

export function Projects() {
  const [filter, setFilter] = useState<Filter>('全部')

  const visible =
    filter === '全部' ? projects : projects.filter((project) => project.category === filter)

  const countOf = (category: Filter) =>
    category === '全部'
      ? projects.length
      : projects.filter((project) => project.category === category).length

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">// projects</p>
          <h2 id="projects-title" className="section-title">
            最近在写的东西
          </h2>
          <p className="section-desc">
            模板、桌面工具和一点服务端。每个仓库都能直接 clone 下来跑，README 里写清了怎么用。
          </p>
          <div className="filters" role="group" aria-label="按类型筛选项目">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={'filter' + (filter === category ? ' is-active' : '')}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
                <span className="filter-count">{countOf(category)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid" aria-live="polite">
          {visible.map((project) => (
            <article className="project-card" key={project.repo}>
              <div className="project-top">
                <span className="chip">{project.category}</span>
                <span className="project-lang">
                  <span
                    className="lang-dot"
                    style={{ backgroundColor: project.languageColor }}
                    aria-hidden="true"
                  />
                  {project.language}
                </span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <ul className="tags" aria-label="技术标签">
                {project.tags.map((tag) => (
                  <li className="tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>

              <a
                className="project-link"
                href={profile.links.github + '/' + project.repo}
                target="_blank"
                rel="noreferrer"
              >
                查看源码
                <ArrowUpRightIcon className="icon" />
              </a>
            </article>
          ))}
        </div>

        <p className="section-foot">
          还有 {profile.publicRepos - projects.length} 个仓库没列出来，去{' '}
          <a className="text-link" href={profile.links.github + '?tab=repositories'} target="_blank" rel="noreferrer">
            GitHub
          </a>{' '}
          上翻。
        </p>
      </div>
    </section>
  )
}
