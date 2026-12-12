// 个人信息都集中在这里，改文案不用动组件。
// 简历里的内容只保留脱敏后的部分：公司用泛化称呼；手机号、生日、政治面貌、客户名都不进仓库。

import avatarUrl from '../assets/avatar.png'

export type Language = {
  name: string
  color: string
}

export const profile = {
  name: 'Java神秘高手',
  handle: 'KotlinHero',
  role: 'Java / Kotlin 工程师 · 工业互联网',
  location: '中国 · 杭州',
  tagline: '写 Java、Kotlin 和 Go，也写给 AI Agent 读的工程文档。',
  intro: [
    '三年工业互联网平台开发：电力能源行业的 MIS 平台，做过低代码底座、设备管理、数据集成和安全生产 / AI 视觉，交付过多个央国企电力项目。',
    '写 Java 和 Kotlin，也用 Go 做自托管工具：内网隧道门户、Spring Boot 多模块模板，以及给 AI Agent 读的工程文档。',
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
  /** 工龄，关于区的档案事实 */
  tenure: '3 年',
  /** 行业方向，关于区的档案事实 */
  domain: '电力能源 · 工业互联网',
  languages: [
    { name: 'Kotlin', color: '#a97bff' },
    { name: 'Java', color: '#b07219' },
    { name: 'Go', color: '#00add8' },
    { name: 'TypeScript', color: '#3178c6' },
  ] satisfies Language[],
  focus: ['后端服务', '桌面应用', '内网工具'],
  now: '在推进内网隧道门户的线上部署：门户、agent 和自动更新都已经跑通。',
} as const
