export type ProjectCategory = '内网工具' | '模板' | '桌面应用'

export type Project = {
  /** 仓库名，同时用来拼 GitHub 链接 */
  repo: string
  title: string
  description: string
  category: ProjectCategory
  language: string
  languageColor: string
  tags: string[]
}

// 精选项目，内容取自各仓库的 README / 简介。新增项目：往数组里加一项即可。
// 顺序即档案编号，最近在做的排前面；只收公开、访客点得开的仓库。
export const projects: Project[] = [
  {
    repo: 'intranet-portal',
    title: '内网门户 · intranet-portal',
    description:
      '把内网系统按域名发布出去的门户：Go 单二进制做反向代理、导航页和站点管理，隧道由内网机器用 ssh -R 打进回环端口；站点在线状态、端口自动分配和 agent 自动更新都收在同一处。',
    category: '内网工具',
    language: 'Go',
    languageColor: '#00add8',
    tags: ['Go', 'SSH 反向隧道', '自托管', '单二进制'],
  },
  {
    repo: 'intranet-agent',
    title: '内网 agent · intranet-agent',
    description:
      '跑在内网 Win7 机器上的常驻 agent：从门户拉期望状态，用进程内 SSH 维护多条远程转发，心跳保活、失败退避重连；单文件、零运行时依赖，带自动更新和回滚。',
    category: '内网工具',
    language: 'Go',
    languageColor: '#00add8',
    tags: ['Go', 'Windows 7', '隧道调和', '自动更新'],
  },
  {
    repo: 'springboot-gradle-multi-module-template-kt',
    title: 'Spring Boot 多模块模板 · Kotlin',
    description:
      '可直接作为 GitHub Template 使用的 Spring Boot 4 + Gradle 多模块工程：app / core / domain / infra 单向分层，Version Catalog 统一版本，内置 CI 与一键改名脚本。',
    category: '模板',
    language: 'Kotlin',
    languageColor: '#a97bff',
    tags: ['Spring Boot 4', 'Kotlin 2.3', 'Gradle 9', 'GitHub Template'],
  },
  {
    repo: 'springboot-gradle-multi-module-template-java',
    title: 'Spring Boot 多模块模板 · Java',
    description:
      '同一套分层结构的 Java 21 版本，依赖方向、版本管理与 CI 保持一致，适合团队快速起一个新服务。',
    category: '模板',
    language: 'Java',
    languageColor: '#b07219',
    tags: ['Spring Boot 4', 'Java 21', 'Gradle', 'Multi-module'],
  },
  {
    repo: 'HealthSystemAutoHelper',
    title: 'HealthSystemAutoHelper',
    description:
      '面向基层公卫系统的数据批处理工具：Excel 导入、高血压 / 糖尿病风险分层、随访与体检录入；Compose Desktop 界面 + 浏览器自动化。',
    category: '桌面应用',
    language: 'Kotlin',
    languageColor: '#a97bff',
    tags: ['Kotlin Multiplatform', 'Compose Desktop', '自动化'],
  },
  {
    repo: 'echo-weave-wpf',
    title: 'Echo Weave',
    description:
      'Windows 桌面端的鼠标键盘录制回放工具：用场景与预设编排流程，支持事件时间轴截图、按名称检索历史记录和 WebSocket 联动。',
    category: '桌面应用',
    language: 'C#',
    languageColor: '#178600',
    tags: ['WPF', '.NET 8', '桌面自动化'],
  },
]

export const projectCategories: Array<ProjectCategory | '全部'> = ['全部', '内网工具', '模板', '桌面应用']