// 个人信息都集中在这里，改文案不用动组件。
// 注：education 来自旧账号 XuZheng0912 的 profile README，其余来自 github.com/KotlinHero。

import avatarUrl from '../assets/avatar.png'

export type Language = {
  name: string
  color: string
}

export const profile = {
  name: 'Java神秘高手',
  handle: 'KotlinHero',
  role: 'Java / Kotlin 工程师',
  location: '中国 · 杭州',
  education: '扬州大学 · 软件工程',
  tagline: '写 Java 和 Kotlin，也写给 AI Agent 读的工程文档。',
  intro: [
    '后端和桌面端都做：日常在 Spring Boot、Kotlin Multiplatform、Compose 和 Gradle 之间来回切换。',
    '最近把精力放在两件事上：一套开箱即用的 Spring Boot 多模块模板，以及一整套覆盖 Kotlin 生态的 Agent Skills —— 把官方文档蒸馏成 Agent 能按需加载的知识包。',
  ],
  links: {
    github: 'https://github.com/KotlinHero',
    /** 本主页的源码仓库，推到 GitHub 后即可用 */
    siteRepo: 'https://github.com/KotlinHero/kotlinhero-home',
    avatar: avatarUrl,
  },
  publicRepos: 22,
  /** GitHub 账号创建年份 */
  since: 2020,
  coordinates: '30.27°N 120.15°E',
  languages: [
    { name: 'Java', color: '#b07219' },
    { name: 'Kotlin', color: '#a97bff' },
    { name: 'TypeScript', color: '#3178c6' },
    { name: 'Rust', color: '#dea584' },
  ] satisfies Language[],
  focus: ['后端服务', '桌面应用', 'Agent 工具链'],
  now: '在维护 Spring Boot 多模块模板，并把 Kotlin 生态的 Agent Skills 补齐。',
} as const
