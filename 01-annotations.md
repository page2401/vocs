# 01. 专属标注与元数据 \[Vocs v2 指令容器与 GFM 兼容性基准]

不同静态网站生成器对“提示框 / 标注（Callouts / Admonitions）”和页面元数据的语法约定存在显著分歧。本文件由原始 GFM 母版派生适配至 **Vocs v2 (`vocs@2.14.1`)**。

## 1. Frontmatter 元数据与 `# 标题 [副标题]` 提取机制

Vocs v2 同时支持标准 YAML Frontmatter 与极具辨识度的 **一级标题方括号副标题语法**（由内置 `remarkSubheading` 与 `remarkDefaultFrontmatter` 处理）：

* **当前页标题字段**：`title: "01. 专属标注与元数据"`（若省略 YAML，Vocs 会自动从正文首个 `# 标题 [副标题]` 中提取 `title` 与 `description`，并同步喂给 `<title>`、JSON-LD 与 `/llms.txt`）
* **页面布局与导航控制**：支持在单页 Frontmatter 声明 `layout: 'full' | 'minimal' | 'blank'`、`outline`、`showSidebar`、`showAskAi` 与 `searchPriority`
* **行内徽章指令（Text Directive）**：内置 `remarkBadge` 支持零导入书写状态徽章，例如 :badge[Stable]{success} 、 :badge[Waku RSC]{tip} 与 :badge[Zero CDN]{warning}

## 2. 标准提示语义块（Vocs `:::` 容器指令体系）

Vocs v2 基于 `remark-directive` 内置了 `remarkCallout` 插件，支持 `:::note`、`:::info`、`:::tip`、`:::warning`、`:::danger`、`:::success` 以及通用 `:::callout`，并采用与 Astro Starlight 一致的**方括号自定义标题语法** `:::tip[自定义标题]`（同时也可从 `vocs` 按需导入 JSX `<Callout>` 组件）：

:::note
默认信息提示块：静态站点对比平台的每个子模块均独立维护 `main`（源码）与 `page`（构建产物）双分支，互不污染提交历史。
:::

:::tip[性能优化建议]
在派生到三冒号指令体系时，VitePress / VuePress 写作空格分隔的 `::: tip 性能优化建议`，而 **Vocs v2** 与 Astro Starlight 遵循标准 CommonMark Directive Label 规范，写作方括号形式 `:::tip[性能优化建议]`。
:::

:::warning[版本边界注意]
注意区分各派系关键字命名——Vocs v2 同时内置了 `:::note`（中性灰）、`:::info`（信息蓝）、`:::tip`（高亮紫）、`:::success`（成功绿）、`:::warning`（警告黄）与 `:::danger`（危险红）六种语义色阶。
:::

:::danger[不可逆分支覆盖警告]
自动化流水线在向 `page` 分支推送构建产物时会启用 `force_orphan: true`，切勿在 `page` 分支直接手工修改代码！
:::

## 3. 可折叠详情容器（原生 HTML `<details>` 与 `:::details`）

由于 Vocs 页面底层通过 `@mdx-js/rollup`（MDX v3）编译，使用原生 HTML `<details>` 与 `<summary>` 标签时，必须在 `</summary>` 闭合标签后**保留一行空行**，内部 Markdown 代码块与数学公式即可正常解析（此外 Vocs 亦内置了 `remarkDetails` 插件支持 `:::details[折叠标题]` 语法糖）：

<details>
  <summary>点击展开查看 Vocs v2 标注指令与折叠容器源码结构</summary>

  ```markdown
  :::tip[Agent 语料往返兼容]
  Vocs 构建 `/llms-full.txt` 与单页 `.md` 镜像时，会将未单独覆写的指令还原为干净可读的 Markdown 文本。
  :::
  ```

  除了代码块，折叠容器内同样支持列表、表格与行内数学公式 $f(x) = x^2 + 1$。
</details>

## 4. GitHub 风格引用警报（GFM Alerts）跨框架直通测试

以下三段在**所有派生子模块中均保持一字不改**，用于测试：如果不做任何方言改写、直接把母版 `.md` 丢进目标生成器，哪些框架能原样渲染，哪些会退化为普通引用文本（实测 **Vocs `2.14.1`** 默认仅启用 `remark-gfm` 表格/任务列表/脚注，未内置 GFM Alert 引用块转换插件，因此下方三段会原样退化为普通 `<blockquote>` 并露出 `[!NOTE]` 等字面标记）：

> \[!NOTE]
> 这是一段标准的 GitHub Flavored Markdown `[!NOTE]` 警报文本，用于检验各生成器对母版语法的零改造直通能力。

> \[!IMPORTANT]
> 跨平台迁移 Markdown 文档时，是否原生兼容 `> [!IMPORTANT]` 与 `> [!WARNING]` 直接决定了母版文档的派生改造成本。

> \[!CAUTION]
> 若目标生成器未内置 GFM Alert 解析器（如 VuePress v1、Starlight 默认配置、Docsify v4 旧插件），上方标记会退化为普通引用块并原样露出 `[!CAUTION]` 字符串。
