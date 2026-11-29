# 00. 概览与版本档案 \[Vocs v2 · Agent-First + Waku React 19 RSC]

本站点由独立仓库 [`page2401/vocs`](https://github.com/page2401/vocs) 构建，基于主仓库 `page2401.github.io/docs/` 的标准 GFM 原始母版派生适配而来，用于量化 wevm（`viem` / `wagmi` 团队）出品的 **Vocs v2 (`vocs@2.14.1`)** 搭配 **Vite 8 (`8.4.0` · Rolldown)** 与 **Waku (`1.0.0-rc.5` · 极简 React 19 Server Components 框架)** 在 `renderStrategy: 'full-static'` 纯静态导出模式下的真实工程表现。

## 为什么 Vocs v2 值得与 Next.js 文档栈对照？

1. **轻量 Waku React 19 RSC 替代重量级 Next.js App Router**：不同于强绑定 Next.js 构建管线的 Fumadocs / Nextra，Vocs v2 直接构建在 Vite 8（Rolldown）与 Waku `1.0.0-rc.5` 之上，既保留了 React 19 Server Components 的编译期静态组件下沉能力，又可通过 `renderStrategy: 'full-static'` 一键直出纯静态 HTML + RSC Payload 切块。
2. **原生 Agent-First 语料管线（零配置直出 `llms.txt` 与 `.md` 镜像）**：每次执行 `vocs build`，内置 `vocs:llms` 插件会自动遍历 `src/pages/` 产出根目录 `/llms.txt`（结构化章节索引）、`/llms-full.txt`（单文件全站纯净 Markdown 语料）、`/markdown-manifest.json`（SHA-256 部署完整性校验清单）以及每页独立的 `.md` 镜像端点（并在服务端模式下原生支持 `Accept: text/markdown` 与 AI Crawler `User-Agent` 内容协商）。
3. **Rust Wasm 编译期 Mermaid 引擎 `ondine`**：Vocs v2 内置 wevm 自研的 `ondine@0.0.3`，在构建期直接将标准 ` ```mermaid ` 代码块通过 Rust Wasm 编译为自适应明暗主题的内联 `<svg>`，彻底省去客户端约 1.5 MB（gzip 前约 5.5 MB）的 Mermaid JS 运行时开销。

## 五大基准测试章节导航

| 章节路径 | 测试维度 | Vocs v2 (`2.14.1`) 核心实测特征 |
| :--- | :--- | :--- |
| [`01. 专属标注与元数据`](/01-annotations.mdx) | 专属标注与指令体系 | 支持 `# 标题 [副标题]` 自动提取元数据、`:badge[文本]{variant}` 行内徽章与 `:::note` / `:::tip[标题]` 容器；原生未内置 GFM `> [!NOTE]` 警报转换 |
| [`02. 流程图与时序图`](/02-diagrams.mdx) | 流程图与时序图 | 内置 `ondine@0.0.3`（Rust Wasm）在编译期将标准 ` ```mermaid ` 零改动直出为单色工程风 `<svg>`，客户端零 Mermaid JS 体积 |
| [`03. 数学公式排版`](/03-math.mdx) | 数学公式排版 | `remark-math@6.0.0` + 防 `rehypeShiki` 抢占桥接层 + `rehype-katex@7.0.1` + `_root.css` 本地打包 `katex@0.19.1` 字体（零外部 CDN） |
| [`04. 目录结构与路由取舍`](/04-directory/index.mdx) | 目录结构与路由隔离 | `src/pages/` 物理隔离仓库根 `README.md`；`rehypeLinks` 自动剥离 `.mdx` 后缀并在构建期强校验死链（`checkDeadlinks: true`） |
| [`05. 高阶代码块与语法高亮`](/05-code-blocks.mdx) | Shiki Twoslash 代码块 | 原生集成 Shiki `3.23.0` + TypeScript `twoslash` 类型悬浮提示、`[filename]` 标题、`[!code hl]` / `[!code ++]` 与带图标 `:::code-group` |

## 子模块精确锁定版本档案

| 依赖模块 | 精确锁定版本 | 在本子站中的职责 |
| :--- | :--- | :--- |
| `vocs` | `2.14.1` | 核心文档编译器、UI 组件层、`llms.txt` 生成器与 Markdown 内容协商管线 |
| `waku` | `1.0.0-rc.5` | 基于 `@vitejs/plugin-rsc` 的轻量 React 19 Server Components 路由与静态预渲染框架 |
| `vite` / `@vitejs/plugin-react` | `8.4.0` / `6.3.0` | 基于 Rolldown 的第 8 代极速多环境打包器（同时驱动 `rsc`、`ssr` 与 `client` 构建） |
| `react` / `react-dom` | `19.3.1` | React 19 Server Components 与客户端交互岛（Search、Tabs、ThemeToggle）运行时 |
| `ondine` | `0.0.3` | wevm 自研 Rust Wasm 编译期 Mermaid → 内联 `<svg>` 渲染器（零客户端图表 JS） |
| `shiki` / `@vocs/twoslash-rust` | `3.23.0` / `0.1.0` | 构建期双主题语法着色、TypeScript Twoslash 类型推导与 Rust 代码块扩展支持 |
| `minisearch` | `7.2.0` | 内置离线全文检索引擎（构建期生成 `assets/search-index-<hash>.json` 驼峰切词索引） |
| `tailwindcss` | `4.3.5` | CSS-first 原子化样式层（全部作用域隔离于 `vocs:` 前缀，不污染正文样式） |
| `remark-math` / `rehype-katex` | `6.0.0` / `7.0.1` | 构建期 LaTeX 公式语法解析与静态 KaTeX HTML 生成 |
| `katex` | `0.19.1` | 本地静态打包数学公式样式表与 `.woff2` 字体资源（100% 零外部 CDN / 零 Google Fonts） |
