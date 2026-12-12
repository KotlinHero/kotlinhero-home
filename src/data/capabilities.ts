// 能力分组：每组 = 一句定位 + 做法 + 技术 + 证据。
// evidence 的 label 对应页面上的区块编号（经历 01 / 作品 03），href 指向具体条目。

export type EvidenceRef = {
  label: string
  href: string
}

export type Capability = {
  title: string
  positioning: string
  points: string[]
  tech: string[]
  evidence: EvidenceRef[]
}

export const capabilities: Capability[] = [
  {
    title: '平台与后端架构',
    positioning: '低代码底座与模块化分层，把定制挡在标准产品之外。',
    points: [
      '以数据库设计驱动标准业务程序生成，标准功能配置化完成、非标需求编码扩展。',
      '负责模块级产品结构设计与标准 API 接口规范，降低后期运维成本。',
      'Spring Boot 多模块工程 + 版本目录统一管理，可直接作为 GitHub Template 使用。',
    ],
    tech: ['Spring Boot', 'Spring Cloud', 'Nacos', 'Gradle', '达梦'],
    evidence: [
      { label: '经历 02', href: '#exp-2023' },
      { label: '作品 01', href: '#work-1' },
    ],
  },
  {
    title: '数据与系统集成',
    positioning: '把跨系统的数据流转，沉成一套通用数据服务。',
    points: [
      '可配置的远程文件采集与解析，替代各项目重复开发。',
      '设备台账与检验 / 定检任务生成，打通多场站、跨业务数据流转。',
      'PostgreSQL / Redis / MongoDB / 达梦多库并用，适配信创环境。',
    ],
    tech: ['PostgreSQL', 'Redis', 'MongoDB', '达梦'],
    evidence: [{ label: '经历 02', href: '#exp-2023' }],
  },
  {
    title: '端与自动化交付',
    positioning: '桌面端与浏览器自动化，把重复劳动变成工具。',
    points: [
      'Compose Multiplatform / WPF / Avalonia 做桌面端，兼容到 Windows 7。',
      'Excel 导入 + 网页登录填报自动化，结果本地留存。',
      '鼠标键盘录制回放、事件时间轴截图与 WebSocket 联动。',
    ],
    tech: ['Compose MP', 'WPF', 'Avalonia', 'Flutter'],
    evidence: [
      { label: '作品 05', href: '#work-5' },
      { label: '作品 06', href: '#work-6' },
    ],
  },
  {
    title: 'AI 与研发效率',
    positioning: '用 LLM 与 Agent 改造日常研发链路。',
    points: [
      'LLM 辅助代码重构与单测生成，Agent 自动化工具。',
      '自研全栈框架的 IDE 插件：接口补全、程序导航。',
      '内网隧道 agent：期望状态调和、自动更新与回滚。',
    ],
    tech: ['IntelliJ Platform', 'Go', 'SSH', 'LLM'],
    evidence: [
      { label: '作品 02', href: '#work-2' },
      { label: '作品 04', href: '#work-4' },
    ],
  },
  {
    title: '交付与协作',
    positioning: '把技术定成规范，也带进现场。',
    points: [
      '央国企信创项目现场实施，处理环境与数据适配问题。',
      '编写标准 API 接口规范与定版技术文档，降低后期运维成本。',
      '负责高难新技术的引入与推广，缩短团队上手时间。',
    ],
    tech: ['信创', 'API 规范', '技术文档', '现场交付'],
    evidence: [{ label: '经历 02', href: '#exp-2023' }],
  },
]
