// 作品分两层：工作项目（内部，无外链）与开源项目（GitHub 链接）。
// 编号按数组顺序连续排：工作 01–02，开源 03–06；能力区的证据引用依赖这个顺序。

export type WorkProject = {
  id: string
  title: string
  description: string
  tags: string[]
  /** 右侧标注，例如「内部 · 未开源」 */
  status: string
}

export type OpenSourceProject = {
  id: string
  /** 仓库名，用来拼 GitHub 链接 */
  repo: string
  title: string
  description: string
  language: string
  languageColor: string
  tags: string[]
}

export const workProjects: WorkProject[] = [
  {
    id: 'work-1',
    title: '电力能源工业互联网 MIS 平台',
    description:
      '电力能源行业的工业互联网低代码平台：设备管理、数据集成、安全生产与 AI 视觉，支撑多家央国企电力项目交付。',
    tags: ['低代码', '设备管理', '数据集成', 'AI 视觉'],
    status: '内部 · 未开源',
  },
  {
    id: 'work-2',
    title: '全栈框架 IDE 插件',
    description:
      '自研全栈框架的 IDE 辅助工具：Java 服务方法补全、XML/HTML 自定义标签识别、按程序号跳转源码。',
    tags: ['IntelliJ Platform', '接口联动'],
    status: '内部 · 未开源',
  },
]

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: 'work-3',
    repo: 'intranet-portal',
    title: '内网门户 · intranet-portal',
    description:
      '按域名把内网系统发布出去的门户：Go 单二进制做反向代理与站点管理，隧道由内网机器 ssh -R 打通。',
    language: 'Go',
    languageColor: '#00add8',
    tags: ['Go', 'SSH 反向隧道', '自托管', '单二进制'],
  },
  {
    id: 'work-4',
    repo: 'intranet-agent',
    title: '内网 agent · intranet-agent',
    description:
      '内网 Win7 上的常驻 agent：拉期望状态、用进程内 SSH 维护多条远程转发，带自动更新。',
    language: 'Go',
    languageColor: '#00add8',
    tags: ['Go', 'Windows 7', '隧道调和', '自动更新'],
  },
  {
    id: 'work-5',
    repo: 'HealthSystemAutoHelper',
    title: 'HealthSystemAutoHelper',
    description:
      '基层公卫的数据批处理工具：Excel 导入、风险分层与随访录入，Compose Desktop + 浏览器自动化。',
    language: 'Kotlin',
    languageColor: '#a97bff',
    tags: ['Kotlin Multiplatform', 'Compose Desktop', '自动化'],
  },
  {
    id: 'work-6',
    repo: 'echo-weave-wpf',
    title: 'Echo Weave',
    description:
      'Windows 桌面端的鼠标键盘录制回放：场景编排、事件时间轴截图与历史检索。',
    language: 'C#',
    languageColor: '#178600',
    tags: ['WPF', '.NET 8', '桌面自动化'],
  },
]

/** 两个模板不占整行，合并成作品区底部的一行链接 */
export const templates = [
  { repo: 'springboot-gradle-multi-module-template-kt', label: 'Kotlin' },
  { repo: 'springboot-gradle-multi-module-template-java', label: 'Java' },
]