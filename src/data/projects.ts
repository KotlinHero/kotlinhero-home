export type ProjectCategory = '模板' | '桌面应用' | '服务端'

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
export const projects: Project[] = [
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
  {
    repo: 'simple-ssh-tunnel-manager',
    title: 'SSH Tunnel Manager',
    description:
      '基于 customtkinter 的 SSH 反向隧道管理器：可视化配置跳板机，通过 ssh -NR 建立隧道，心跳保活、断线自动重连，兼容到 Windows 7。',
    category: '桌面应用',
    language: 'Python',
    languageColor: '#3572a5',
    tags: ['Python', 'customtkinter', 'SSH'],
  },
  {
    repo: 'onebot11-server',
    title: 'onebot11-server',
    description:
      '基于 Kotlin 与 Gradle 多模块搭建的 OneBot 11 服务端，为社群提供 QQ 机器人能力。',
    category: '服务端',
    language: 'Kotlin',
    languageColor: '#a97bff',
    tags: ['Kotlin', 'OneBot 11', 'QQ Bot'],
  },
]

export const projectCategories: Array<ProjectCategory | '全部'> = ['全部', '模板', '桌面应用', '服务端']
