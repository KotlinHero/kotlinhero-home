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
  role: 'Java / Kotlin / Go 工程师',
  location: '中国 · 杭州',
  education: '扬州大学 · 软件工程',
  tagline: '写 Java、Kotlin 和 Go，也写给 AI Agent 读的工程文档。',
  intro: [
    '后端和桌面端都做：日常在 Spring Boot、Kotlin Multiplatform、Compose 和 Gradle 之间切换，最近用 Go 把内网系统搬到了公网。',
    '最近的重点是一套内网隧道门户：门户负责按域名反代、导航和站点管理，agent 跑在内网 Win7 上维持 ssh -R 隧道并自动更新。另一条线是开箱即用的 Spring Boot 多模块模板。',
  ],
  links: {
    github: 'https://github.com/KotlinHero',
    /** 本主页的源码仓库 */
    siteRepo: 'https://github.com/KotlinHero/kotlinhero-home',
    avatar: avatarUrl,
  },
  /** GitHub 上的公开仓库数 */
  publicRepos: 9,
  /** 没进项目清单的公开仓库，用在项目区底部 */
  unlistedNote: '本主页源码、mihon fork 和旧账号配置仓库',
  /** GitHub 账号创建年份 */
  since: 2020,
  coordinates: '30.27°N 120.15°E',
  languages: [
    { name: 'Kotlin', color: '#a97bff' },
    { name: 'Java', color: '#b07219' },
    { name: 'Go', color: '#00add8' },
    { name: 'TypeScript', color: '#3178c6' },
  ] satisfies Language[],
  focus: ['后端服务', '桌面应用', '内网工具'],
  now: '在推进内网隧道门户的线上部署：门户、agent 和自动更新都已经跑通。',
} as const