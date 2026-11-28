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
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-head">
          <span className="section-num">01</span>
          <h2 id="projects-title" className="section-title">
            项目
          </h2>
          <span className="section-label">Selected works</span>
        </header>

        <p className="section-intro">
          模板、桌面工具和一点服务端。每个仓库都能直接 clone 下来跑，README 里写清了怎么用。
        </p>

        <div className="filter-bar" role="group" aria-label="按类型筛选项目">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
              <span className="filter-count">{countOf(category)}</span>
            </button>
          ))}
        </div>

        <ul className="project-list" aria-live="polite">
          {visible.map((project) => (
            <li className="project-item" key={project.repo}>
              <a
                className="project-row"
                href={profile.links.github + '/' + project.repo}
                target="_blank"
                rel="noreferrer"
              >
                <span className="project-num">{archiveNo(project.repo)}</span>
                <span className="project-main">
                  <span className="project-title">{project.title}</span>
                  <span className="project-desc">{project.description}</span>
                </span>
                <span className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="project-lang">
                  <span
                    className="lang-dot"
                    style={{ backgroundColor: project.languageColor }}
                    aria-hidden="true"
                  />
                  {project.language}
                </span>
                <span className="project-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        {unlisted > 0 && filter === '全部' ? (
          <p className="project-foot">
            全部 {profile.publicRepos} 个仓库里还有 {unlisted} 个没列出来，去{' '}
            <a href={profile.links.github + '?tab=repositories'} target="_blank" rel="noreferrer">
              GitHub
            </a>{' '}
            上翻。
          </p>
        ) : null}
      </div>
    </section>
  )
}
