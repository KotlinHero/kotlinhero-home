# kotlinhero-home

KotlinHero 的个人主页 —— 一份「工程师档案」风格的单页站点：纸面与墨色、超大姓名、编号索引。
手写 Vite + React + TypeScript，没有 UI 库、没有外部图片、没有运行时依赖。

## 预览

桌面（1440px，浅色）：

![桌面浅色](docs/preview-desktop.png)

桌面（深色主题）：

![桌面深色](docs/preview-dark.png)

手机（390px，整页）：

![手机](docs/preview-mobile.png)

> 截图里的中文字体是截图环境的回退字体，实际打开会跟随系统（PingFang SC / 微软雅黑 / Noto Sans CJK）。

## 设计

- **方向**：把主页做成一份工作档案。第一眼是名字，其次才是内容；用字号、留白和细线分组，不用卡片和阴影。
- **首屏**：满版文字。`JAVA` / `神秘高手` 两行撑满视口宽度，页边注（档案编号、坐标、年份）用等宽小字退到后面。
- **排版**：拉丁文用 Space Grotesk，元数据、标签、编号用 JetBrains Mono，中文回退系统黑体；字号层级只有展示字、标题、正文、元数据四档。
- **配色**：浅色是纸面 `#f2efe6` + 墨色 `#16150f`，深色反过来；强调色沿用 Kotlin 紫，只用在编号、悬停和链接上。
- **结构**：00 首页 / 01 项目 / 02 技能 / 03 关于 / 04 联系。项目是带固定档案编号的索引行而不是卡片，筛选后不重排；联系区整块反色，作为长页的段落停顿。
- **对齐**：全页只有两条竖向锚线——容器左缘（编号、正文、细线）和编号沟槽之后的内容缘（区块标题、项目标题、引言），1440 下分别是 100px 和 188px。
- **动效**：首屏两行字逐行升起，行悬停时标题右移、底色变淡紫、箭头指向外链；`prefers-reduced-motion` 下全部关闭。
- **主题**：默认跟随系统，可手动切换并记住选择；首屏前用内联脚本定好主题，不闪白。

## 技术栈

| 用途 | 选择 |
| --- | --- |
| 构建 | Vite 8 |
| UI | React 19 |
| 语言 | TypeScript 7（strict） |
| 样式 | 原生 CSS + CSS 变量（无 Tailwind） |
| Lint | Oxlint（Vite 模板自带） |
| 部署 | GitHub Actions → GitHub Pages |

## 本地开发

要求 Node.js ≥ 20.19（本仓库用 pnpm）。

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # 类型检查 + 产出 dist/
pnpm preview    # 本地预览 dist/
pnpm lint
```

## 目录结构

```
.
├── index.html                  # 入口 HTML：meta / OG / 字体 preload / 首屏主题脚本
├── public/favicon.svg          # 站点图标
├── docs/                       # README 用的预览截图
├── src/
│   ├── main.tsx
│   ├── App.tsx                 # 页面骨架
│   ├── index.css               # 设计变量、字体、全部样式
│   ├── assets/
│   │   ├── avatar.png          # 本地头像（不走第三方 CDN）
│   │   └── fonts/              # Space Grotesk / JetBrains Mono 子集 + OFL 许可证
│   ├── data/
│   │   ├── profile.ts          # 姓名、简介、链接、语言、年份
│   │   ├── projects.ts         # 精选项目
│   │   └── skills.ts           # Agent Skills 分组
│   ├── components/             # Header / Hero / Projects / Skills / About / Contact / Footer
│   ├── hooks/                  # useTheme、useActiveSection
│   └── lib/keepTerms.tsx       # 展示文案里的技术名词不拆行
└── .github/workflows/deploy.yml
```

`.oil-ui/` 是设计过程的工作区（截图、证据），已被自身的 `.gitignore` 忽略，不属于交付内容。

## 改内容去哪

- **自我介绍、链接、统计数字** → `src/data/profile.ts`
- **加项目** → 往 `src/data/projects.ts` 的数组里加一项，`category` 决定它出现在哪个筛选标签下
- **加 Skill** → `src/data/skills.ts`，分组顺序即页面顺序
- **配色 / 字号 / 间距** → `src/index.css` 顶部的 CSS 变量，浅色深色各一套
- **首屏大字** → `Hero.tsx` 里的 `JAVA` / `神秘高手` 两行；字号由 `--fs-hero` 控制，随视口宽度缩放

## 部署

### GitHub Pages（已配好）

1. 推到 GitHub 的 `main` 分支；
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**；
3. workflow 会自动构建并发布到 `https://<user>.github.io/kotlinhero-home/`。

`vite.config.ts` 里 `base: './'` 让产物可以放在任意子路径下，不需要按仓库名改配置。
如果以后要自定义域名或加单页路由，再把它改成 `'/' ` 或对应绝对路径。

### 其他平台

`pnpm build` 之后把 `dist/` 传到任意静态托管（Cloudflare Pages / Netlify / Vercel / 对象存储）即可，不需要 Node 运行时。

## 字体许可

- Space Grotesk：SIL Open Font License 1.1（`src/assets/fonts/OFL-space-grotesk.txt`）
- JetBrains Mono：SIL Open Font License 1.1（`src/assets/fonts/OFL-jetbrains-mono.txt`）

两套字体只打包了 latin 子集（`woff2`，共约 54KB），中文交给系统字体。

## 待补充 / 待确认

- [ ] `index.html` 的 `og:url` 与 `og:image`（建议补一张 1200×630 的 `public/og.png`）
- [ ] 联系邮箱（目前只有 GitHub）；需要的话在 `profile.ts` 里加字段并在 `Contact.tsx` 展示
- [ ] 「教育」来自旧账号 XuZheng0912 的 profile README，确认是否保留
- [ ] 项目与 Skills 的描述取材自各仓库 README，措辞可以按自己的说法再改

## License

页面文案与个人资料归 KotlinHero 所有；代码部分随意取用。
