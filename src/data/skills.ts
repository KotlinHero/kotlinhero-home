export type Skill = {
  name: string
  description: string
  repo: string
}

export type SkillGroup = {
  title: string
  hint: string
  items: Skill[]
}

// 把官方文档蒸馏成 SKILL.md + references，Agent 按需加载。
// 仓库：https://github.com/KotlinHero/<repo>
export const skillGroups: SkillGroup[] = [
  {
    title: 'Kotlin / JVM 生态',
    hint: '语言、编译器插件与后端框架',
    items: [
      { name: 'kotlin-skill', description: '语法、惯用法、协程与 Java 互操作', repo: 'kotlin-skill' },
      { name: 'kotlin-kmp-skill', description: 'Gradle 插件、source set、expect / actual', repo: 'kotlin-kmp-skill' },
      { name: 'kotlin-cmp-skill', description: 'Android / iOS / 桌面 / Web 共享 UI', repo: 'kotlin-cmp-skill' },
      { name: 'kotlin-toolchain-skill', description: 'JetBrains Kotlin Toolchain（Amper）', repo: 'kotlin-toolchain-skill' },
      { name: 'kotlin-metro-skill', description: '编译期依赖注入，含 Dagger / Hilt 迁移', repo: 'kotlin-metro-skill' },
      { name: 'ktor-skill', description: '服务端、客户端、插件与安全', repo: 'ktor-skill' },
      { name: 'gradle-skill', description: '构建脚本、插件与多模块工程', repo: 'gradle-skill' },
      { name: 'jimmer-skill', description: 'Jimmer ORM：查询、save 命令、DTO 语言', repo: 'jimmer-skill' },
    ],
  },
  {
    title: 'Web 与前端',
    hint: 'TypeScript 与样式方案',
    items: [
      { name: 'ts-skill', description: 'TypeScript 类型系统与工程配置', repo: 'ts-skill' },
      { name: 'tailwind-skill', description: 'Tailwind CSS v4 的用法与迁移', repo: 'tailwind-skill' },
    ],
  },
  {
    title: 'Agent 工具链',
    hint: '给编码 Agent 的操作手册',
    items: [
      { name: 'dsh-tui-skill', description: 'DSH 终端 UI 的安装、配置与排障', repo: 'dsh-tui-skill' },
      { name: 'pi-skill', description: 'pi 终端编码 Agent 的完整操作手册', repo: 'pi-skill' },
    ],
  },
]

export const skillCount = skillGroups.reduce((total, group) => total + group.items.length, 0)
