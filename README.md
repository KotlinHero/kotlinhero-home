# kotlinhero-home

KotlinHero 的个人主页 —— 一个用 Vite + React + TypeScript 手写的单页站点，没有框架、没有 UI 库、没有额外运行时依赖。

- 深色 / 浅色主题（跟随系统，可手动切换，刷新不闪白）
- 单页锚点导航 + 当前区块高亮
- 项目按类型筛选、Skills 分组展示、滚动淡入
- 响应式，适配到 375px 宽的手机
- 全部内容集中在 `src/data/`，改文案不用碰组件

## 预览

深色主题（1440px）：

![深色主题](docs/preview-dark.jpg)

浅色主题：

![浅色主题](docs/preview-light.jpg)

移动端（390px，整页）：

![移动端](docs/preview-mobile.jpg)

> 截图里的中文字体是截图环境自带的回退字体，实际打开会跟随系统字体。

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
├── index.html                  # 入口 HTML：meta / OG / 首屏主题脚本
├── public/favicon.svg          # 站点图标
├── docs/                       # README 用的预览截图
├── src/
│   ├── main.tsx
│   ├── App.tsx                 # 页面骨架 + 滚动淡入
│   ├── index.css               # 全部样式与主题变量
│   ├── data/
│   │   ├── profile.ts          # 姓名、简介、社交链接、语言、数字
│   │   ├── projects.ts         # 精选项目
│   │   └── skills.ts           # Agent Skills 分组
│   ├── components/             # Header / Hero / Projects / Skills / About / Contact / Footer
│   └── hooks/                  # useTheme、useActiveSection
└── .github/workflows/deploy.yml
```

## 改内容去哪

- **自我介绍、链接、统计数字** → `src/data/profile.ts`
- **加项目** → 往 `src/data/projects.ts` 的数组里加一项（`category` 决定它会出现在哪个筛选标签下）
- **加 Skill** → `src/data/skills.ts`，三个分组可以随意调
- **配色 / 排版** → `src/index.css` 顶部的 CSS 变量，深色浅色各一套

## 部署

### GitHub Pages（已配好）

1. 推到 GitHub 的 `main` 分支；
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**；
3. workflow 会自动构建并发布到 `https://<user>.github.io/kotlinhero-home/`。

`vite.config.ts` 里 `base: './'` 让产物可以放在任意子路径下，所以不需要为仓库名改配置。
如果以后要自定义域名或加单页路由，再把它改成 `'/' ` 或对应的绝对路径。

### 其他平台

`pnpm build` 之后把 `dist/` 传到任意静态托管（Cloudflare Pages / Netlify / Vercel / 对象存储）即可，不需要 Node 运行时。

## 待补充 / 待确认

这些是从 GitHub 资料推断的内容，上线前建议核对一遍：

- [ ] `profile.ts` 里的「教育」来自旧账号 XuZheng0912 的 profile README，确认是否要保留
- [ ] 联系邮箱：目前联系方式只有 GitHub，需要的话在 `profile.ts` 里加一个 email 并在 Contact 区展示
- [ ] `index.html` 的 `og:url` 与 `og:image`（建议补一张 1200×630 的 `public/og.png`）
- [ ] 头像用的是 GitHub avatar 直链（`avatars.githubusercontent.com`），介意第三方请求的话可以换成本地图片
- [ ] 项目与 Skills 的描述取材自各仓库 README，措辞可以按自己的说法再改

## License

页面文案与个人资料归 KotlinHero 所有；代码部分随意取用。
