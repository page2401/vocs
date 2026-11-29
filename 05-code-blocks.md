# 05. 高阶代码块与语法高亮 \[Shiki 3.23 + Twoslash + Pierre Highlights]

技术文档中超过 40% 的篇幅由代码块构成，但标准 CommonMark / GitHub Flavored Markdown 仅定义了围栏语言标识（` ```ts `），并未定义文件名标题栏、指定行高亮、带词法着色的行级 Diff 以及多语言 Tab 切换组。本页由原始 GFM 母版派生适配至 **Vocs v2 (`vocs@2.14.1`)**，实测其招牌的 **Shiki `3.23.0` + TypeScript `twoslash`（及可选 `@vocs/twoslash-rust`）** 编译管线。

## 1. 代码块 `[filename]` 标题栏与 Twoslash 编译期类型悬浮提示

Vocs v2 采用与 VitePress 一脉相承的方括号标题语法 `[scripts/resolve-route.ts]`，并开箱内置了 `twoslash` 编译器：只需在围栏语言后加上 `twoslash`，构建期便会调用项目内 TypeScript 语言服务对代码做真实类型检查，并为所有标识符（如 `RouteContext`、`resolveRoute`、`formatDocRoute`）生成零运行时开销的静态类型悬浮气泡：

```ts twoslash [scripts/resolve-route.ts]
export interface RouteContext {
  basePath: string
  slug: string
  cleanUrls: boolean
}

export function formatDocRoute(ctx: RouteContext): string {
  const prefix = ctx.basePath.endsWith('/') ? ctx.basePath : `${ctx.basePath}/`
  const normalized = ctx.slug.replace(/^\/+|\/+$/g, '')
  if (!normalized || normalized === 'index') return prefix
  return ctx.cleanUrls ? `${prefix}${normalized}/` : `${prefix}${normalized}.html`
}

export const resolveRoute = formatDocRoute
```

## 2. 关键行聚焦与高亮（`// [!code hl]` 与 `// [!code focus]`）

不同于在围栏头书写 `{3,7-9}` 行号硬编码（增删前置代码极易导致行号漂移），Vocs v2 内置了丰富的 Shiki 注释标记转换器——既支持单行 `// [!code hl]`（或 `// [!code focus]` 虚化其余非关键行），也支持成对的 `// [!code hl:start]` … `// [!code hl:end]` 区块标记：

```jsonc [benchmark.config.json]
{
  "id": "ssg-benchmark",
  "routeStyle": "clean", // [!code hl]
  "strictZeroCdn": true,
  "markdown": {
    "mathEngine": "katex",
    // [!code hl:start]
    "diagramEngine": "ondine",
    "lineHighlight": true,
    "codeTransformers": ["diff", "focus", "twoslash"]
    // [!code hl:end]
  }
}
```

## 3. 保留词法着色的代码增删对比（`// [!code --]` 与 `// [!code ++]`）

借助内置的 `notationDiff` 转换器，Vocs v2 无需退化为丢失语法高亮的纯 `diff` 块，直接在 `ts` 代码块行尾标注 `// [!code --]` 与 `// [!code ++]` 即可同时保留 TypeScript 词法高亮与红绿增删背景：

```ts [scripts/mount-subsite.ts]
import path from 'node:path'

export function mountSubsite(baseDir: string, subPath: string): string | null {
  const cleanRel = decodeURIComponent(subPath).replace(/\.\./g, '') // [!code --]
  return `${baseDir}/${cleanRel}` // [!code --]
  const resolvedBase = path.resolve(baseDir) // [!code ++]
  const target = path.resolve(resolvedBase, decodeURIComponent(subPath).replace(/^\/+/, '')) // [!code ++]
  return target.startsWith(`${resolvedBase}${path.sep}`) ? target : null // [!code ++]
}
```

## 4. 多语言运行时命令组（原生 `:::code-group` 自动图标匹配）

Vocs v2 内置 `remarkCodeGroup` 指令与 `@iconify-json/vscode-icons` 映射表：使用 `:::code-group` 包裹带 `[标签名]` 的代码块，不仅自动合并为可跨页同步状态的横向标签栏，还会根据文件名后缀（如 `package.json`、`deno.json`、`requirements.txt`、`Gemfile`）在编译期自动内联对应的文件类型 SVG 图标：

:::code-group
```bash [Node.js (package.json)]
npm ci && npm run build && touch dist/public/.nojekyll
```

```bash [Deno 2 (deno.json)]
deno task build
```

```bash [Python (requirements.txt)]
pip install -r requirements.txt && sphinx-build -b dirhtml . _build/dirhtml
```

```bash [Ruby (Gemfile)]
bundle install && bundle exec jekyll build
```
:::

## 5. 四大底层高亮引擎能力对照小结

| 高亮引擎代表 | 典型采用框架 | 构建期零运行时 JS | 原生行号 / 行高亮 | 保留词法着色的 Diff |
| :--- | :--- | :--- | :--- | :--- |
| **Shiki / Pierre Highlights** | **Vocs v2 (+ Twoslash)**、VitePress、Starlight、Fumadocs、Nextra、Rspress | ✅ 纯静态 `light-dark()` 变量 | ✅ `[!code hl]` / `[!code focus]` | ✅ `// [!code ++]` |
| **Prism.js** | Docusaurus、VuePress、Eleventy (plugin)、Gatsby | ✅ 静态 Token 类名 | ✅ `{1,3-5}` / 魔法注释 | ⚠️ 需配 diff-highlight 插件 |
| **Pygments / Rouge** | MkDocs Material、Sphinx、Pelican、Jekyll | ✅ Python/Ruby 编译直出 | ✅ `hl_lines` / `emphasize-lines` | ⚠️ 仅标准 `diff` 块红绿 |
| **Chroma / Giallo / hljs** | Hugo (Go Chroma)、Zola (Rust Giallo)、mdBook (hljs) | ✅ (mdBook 为客户端 hljs) | ✅ Hugo/Zola 原生 `hl_lines` | ⚠️ 仅标准 `diff` 块红绿 |
