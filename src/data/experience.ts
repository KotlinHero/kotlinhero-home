// 工作与教育经历，只写脱敏后的信息：公司用泛化称呼，不写客户名、部门与项目金额。
// 顺序即页面顺序，最近的在前；教育放在最后一条，period 用「教育」。

export type Experience = {
  /** 左列的时间区间；教育一项写「教育」 */
  period: string
  /** 机构名（公司用泛化称呼，学校写全名） */
  org: string
  /** 岗位 / 专业方向 */
  role: string
  /** 一句话概述，可选 */
  summary?: string
  /** 具体成果，可选 */
  points?: string[]
}

export const experience: Experience[] = [
  {
    period: '2026.03 – 至今',
    org: '某视频物联上市公司',
    role: '应用软件开发 · 国际业务',
    summary: '国际业务方向的应用软件开发。',
  },
  {
    period: '2023.07 – 2026.01',
    org: '某智慧能源科技公司',
    role: '中级 Java 开发 · 工业互联网',
    points: [
      '工业互联网 MIS 平台：低代码底座、设备管理、数据集成、安全生产与 AI 视觉。',
      '负责模块级产品结构设计与标准 API 规范，支撑多家央国企电力项目交付。',
      '自研全栈框架的 IDE 插件：接口补全、程序导航，降低团队开发成本。',
    ],
  },
  {
    period: '教育',
    org: '扬州大学',
    role: '软件工程 · 本科',
  },
]
