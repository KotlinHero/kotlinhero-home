# kotlinhero-home

[![Deploy to VPS](https://github.com/KotlinHero/kotlinhero-home/actions/workflows/deploy.yml/badge.svg)](https://github.com/KotlinHero/kotlinhero-home/actions/workflows/deploy.yml)

KotlinHero 的个人主页 —— 一份「工程师档案」风格的单页站点：纸面与墨色、超大姓名、编号索引。
Vite + React + TypeScript + Tailwind CSS，没有 UI 组件库、没有外部图片、没有运行时依赖。

- 线上地址：<https://kotlinhero.tech/>
- 仓库：<https://github.com/KotlinHero/kotlinhero-home>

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
- **结构**：00 首页 / 01 经历 / 02 能力 / 03 作品 / 04 关于。经历排在最前；能力用「做法 + 证据 + 技术」指回经历与作品；作品分工作与开源两层、不做筛选；关于区末尾接一整块反色联系带。
- **证据**：能力区每条都链回经历或作品的具体一行，编号与区块一致，点击可跳转。
- **对齐**：全页只有两条竖向锚线——容器左缘（编号、正文、细线）和编号沟槽之后的内容缘（区块标题、项目标题、引言），1440 下分别是 100px 和 188px。
- **动效**：首屏两行字逐行升起，行悬停时标题右移、底色变淡紫、箭头指向外链；`prefers-reduced-motion` 下全部关闭。
- **主题**：默认跟随系统，可手动切换并记住选择；首屏前用内联脚本定好主题，不闪白。
- **样式系统**：Tailwind CSS v4，设计 token 写在 `src/index.css` 的 `@theme` 里（颜色、字号、断点、首屏动画）。深色主题只覆盖 CSS 变量，工具类不动；组件用工具类拼装，CSS 里只保留字体、基础 reset、键盘焦点和 reduced-motion 规则。

## 技术栈

| 用途 | 选择 |
| --- | --- |
| 构建 | Vite 8 + `@tailwindcss/vite` |
| UI | React 19 |
| 语言 | TypeScript 7（strict） |
| 样式 | Tailwind CSS v4（CSS-first 配置，`@theme` 定义 token） |
| Lint | Oxlint（Vite 模板自带） |
| CI/CD | GitHub Actions：push `main` → 构建 → 受限 SSH 发布到 VPS |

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
│   ├── index.css               # Tailwind 入口：@theme token、字体、基础样式
│   ├── assets/
│   │   ├── avatar.png          # 本地头像（不走第三方 CDN）
│   │   └── fonts/              # Space Grotesk / JetBrains Mono 子集 + OFL 许可证
│   ├── data/
│   │   ├── profile.ts          # 姓名、简介、链接、语言、工龄、领域
│   │   ├── experience.ts       # 工作与教育经历（脱敏后）
│   │   ├── capabilities.ts     # 能力分组：做法 / 证据 / 技术
│   │   └── works.ts            # 作品：工作项目 + 开源项目 + 模板
│   ├── components/             # Header / Hero / Experience / Capabilities / Works / About / Footer
│   ├── hooks/                  # useTheme、useActiveSection
│   └── lib/keepTerms.tsx       # 展示文案里的技术名词不拆行
└── .github/workflows/deploy.yml
```

`.oil-ui/` 是设计过程的工作区（截图、证据），已被自身的 `.gitignore` 忽略，不属于交付内容。

## 改内容去哪

- **自我介绍、链接、统计数字** → `src/data/profile.ts`
- **加经历** → `src/data/experience.ts`，公司写泛化称呼，不写客户名、部门与项目金额
- **能力 / 技术栈** → `src/data/capabilities.ts`，`evidence` 的 label 指向经历或作品编号
- **作品** → `src/data/works.ts`：`workProjects` 不链接，`openSourceProjects` 拼 GitHub 链接，模板合并成一行
- **配色 / 字号 / 断点** → `src/index.css` 的 `@theme` 里，深色主题在下方覆盖变量
- **首屏大字** → `Hero.tsx` 里的 `JAVA` / `神秘高手` 两行；字号由 `--fs-hero` 控制，随视口宽度缩放

## 部署

站点已经部署在 VPS 上，通过 Cloudflare Tunnel 提供公网访问（JD Cloud 不允许未备案域名直连 80/443，所以不走裸端口）：

- 线上地址：<https://kotlinhero.tech/>
- 静态文件：服务器 `/opt/kotlinhero-home/dist`，由 `caddy:2-alpine` 容器在 Docker 网络内提供，不映射公网端口
- 入口：复用已有 Cloudflare Tunnel `opengym`（`/opt/opengym/cloudflared/config.yml` 中 `kotlinhero.tech` 和 `www.kotlinhero.tech` 都指向 `http://kotlinhero-web:80`）
- DNS：`kotlinhero.tech` / `www.kotlinhero.tech` 的 CNAME 都指向该 Tunnel，Cloudflare 代理
- `www` 在 Caddy 里 301 到裸域，路径和查询参数保留

### 自动发布

`main` 受分支保护：变更通过 PR 合并后自动上线（也可在 Actions 页面手动 `workflow_dispatch`）：

1. PR 上跑 `build` 检查：安装依赖、`pnpm lint`、`pnpm build`，并把 `dist/` 存成 artifact；
2. 合并进 `main` 后 `deploy` job 先校验该提交来自已合并的 PR，再取出 artifact 打包，通过 SSH 发给服务器上的受限账号 `deployer`；
3. 服务器端是 OpenSSH 强制命令 `/opt/kotlinhero-home/ci-deploy.sh`：只接收压缩包、解压到 `/opt/kotlinhero-home/dist`、清掉已不再引用的旧 hash 资源，不提供交互 shell；
4. 最后对 `https://kotlinhero.tech/` 做健康检查。

### 分支保护与发布守卫

- `main` 开启分支保护（管理员同样适用）：只能通过 PR 合并、必需 `build` 检查、PR 分支必须与 `main` 同步、禁止 force push 和删除分支；
- 直接 `git push origin main` 会被 GitHub 拒绝；
- `deploy` 只在 `main` 推送或手动触发时运行，PR 不会部署到线上；
- push 触发发布前还会用 GitHub API 再校验一次提交来自已合并 PR（双保险）；应急 `workflow_dispatch` 只允许 main，可绕过该检查。

仓库需要这四个 Actions secret（已配置，值不落库）：`SSH_HOST`、`SSH_USER`、`SSH_PRIVATE_KEY`、`SSH_KNOWN_HOSTS`。私钥对应的公钥在服务器 `/home/deployer/.ssh/authorized_keys`，并用 `restrict,command=...` 限制了可用操作。

### 手动兜底

服务器异常或想跳过 CI 时，本机可以直连 root 发布：

```bash
pnpm deploy       # 构建 + 上传 dist + 健康检查（需要能 ssh vps70）
```

## 字体许可

- Space Grotesk：SIL Open Font License 1.1（`src/assets/fonts/OFL-space-grotesk.txt`）
- JetBrains Mono：SIL Open Font License 1.1（`src/assets/fonts/OFL-jetbrains-mono.txt`）

两套字体只打包了 latin 子集（`woff2`，共约 54KB），中文交给系统字体。

## 待补充 / 待确认

- [ ] `og:image`：补一张 1200×630 的 `public/og.png` 并在 `index.html` 声明（`og:url` 已指向线上地址）
- [ ] 「某视频物联上市公司」那段目前只有一句话，可按实际补 1–2 条脱敏后的职责
- [ ] 作品与能力的描述取材自简历与仓库 README，措辞可以按自己的说法再改

## License

页面文案与个人资料归 KotlinHero 所有；代码部分随意取用。
