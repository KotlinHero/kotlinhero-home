import { profile } from '../data/profile'
import { openSourceProjects, templates, workProjects } from '../data/works'

const pad = (value: number) => String(value).padStart(2, '0')

export function Works() {
  return (
    <section
      id="works"
      className="scroll-mt-18 py-[var(--section-y)] max-sm:py-16"
      aria-labelledby="works-title"
    >
      <div className="container-page">
        <header className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-8 border-b border-rule-strong pb-[1.1rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-4">
          <span className="font-mono text-meta tracking-[0.08em] text-accent">03</span>
          <h2 id="works-title" className="text-h2 font-semibold tracking-[-0.03em] text-balance">
            作品
          </h2>
          <span className="text-right font-mono text-meta tracking-[0.08em] text-ink-2 uppercase max-md:hidden">
            Selected work
          </span>
        </header>

        <p className="mt-[1.1rem] ml-[5.5rem] max-w-[52ch] text-body leading-[1.75] text-ink-2 text-pretty max-md:ml-14">
          工作里的平台和插件没有开源，开源的是几个自用工具：每个仓库都能直接 clone 下来跑。
        </p>

        <div className="mt-7 border-t border-rule-strong">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5 font-mono text-meta tracking-[0.08em] text-ink-2 uppercase">
            <span>工作</span>
            <span>Work</span>
          </div>
          {workProjects.map((project, index) => (
            <article
              className="scroll-mt-24 border-b border-rule py-[clamp(1rem,2vw,1.5rem)]"
              id={project.id}
              key={project.id}
            >
              <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-[clamp(1rem,2.5vw,2rem)] max-md:grid-cols-[2.5rem_minmax(0,1fr)] max-md:gap-[0.9rem]">
                <span className="font-mono text-meta tracking-[0.06em] text-ink-3">{pad(index + 1)}</span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-[clamp(1.15rem,1.9vw,1.45rem)] font-semibold tracking-[-0.02em]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-meta tracking-[0.04em] text-ink-3">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-[0.45rem] max-w-[62ch] text-small leading-[1.7] text-ink-2 max-md:text-[0.875rem]">
                    {project.description}
                  </p>
                  <p className="mt-[0.4rem] font-mono text-meta leading-[1.6] text-ink-2">
                    {project.tags.join(' · ')}
                  </p>
                </div>
              </div>
            </article>
          ))}

          <div className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5 font-mono text-meta tracking-[0.08em] text-ink-2 uppercase">
            <span>开源</span>
            <span>Open source</span>
          </div>
          <ul aria-label="开源项目">
            {openSourceProjects.map((project, index) => (
              <li className="scroll-mt-24 border-b border-rule" id={project.id} key={project.id}>
                <a
                  className="group relative grid grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,15rem)_6.5rem_1.25rem] items-center gap-[clamp(1rem,2.5vw,2rem)] py-[clamp(1rem,2vw,1.5rem)] before:pointer-events-none before:absolute before:inset-0 before:bg-accent/6 before:opacity-0 before:transition-opacity before:content-[''] hover:before:opacity-100 max-2xl:grid-cols-[3rem_minmax(0,1fr)_6.5rem_1.25rem] max-md:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] max-md:items-start max-md:gap-[0.9rem]"
                  href={profile.links.github + '/' + project.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="relative font-mono text-meta tracking-[0.06em] text-ink-3">
                    {pad(workProjects.length + index + 1)}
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
        </div>

        <p className="mt-6 font-mono text-meta tracking-[0.03em] text-ink-2">
          另有 Spring Boot 多模块模板：
          {templates.map((template, index) => (
            <span key={template.repo}>
              {index > 0 ? ' / ' : null}
              <a
                className="border-b border-rule-strong text-ink transition-colors hover:border-accent hover:text-accent"
                href={profile.links.github + '/' + template.repo}
                target="_blank"
                rel="noreferrer"
              >
                {template.label}
              </a>
            </span>
          ))}
          ，可直接作为 GitHub Template 使用。
        </p>
      </div>
    </section>
  )
}