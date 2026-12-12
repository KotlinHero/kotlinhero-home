// 技术栈分组：只做展示，不链仓库。分组顺序即页面顺序。

export type StackGroup = {
  title: string
  items: string[]
}

export const stack: StackGroup[] = [
  {
    title: '语言',
    items: ['Java', 'Kotlin', 'Go', 'TypeScript', 'Rust（了解）'],
  },
  {
    title: '后端与数据',
    items: ['Spring Boot', 'Spring Cloud', 'Nacos', 'PostgreSQL', 'Redis', 'MongoDB', '达梦'],
  },
  {
    title: '前端与跨端',
    items: ['Vue 2/3', 'React', 'Compose Multiplatform', 'Flutter', 'Avalonia'],
  },
  {
    title: 'AI 与工具',
    items: ['LLM 辅助重构与单测', 'Agent 自动化', 'IntelliJ 插件'],
  },
  {
    title: '工程实践',
    items: ['Docker / Kubernetes', '模块化与 API 设计', '性能优化', '技术文档'],
  },
]
