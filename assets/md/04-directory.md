# 04. 目录结构与路由取舍 \[src/pages/ 物理隔离与死链强校验]

本章节在 `src/pages/04-directory/` 下建立了一个标准的多级嵌套子目录 `nested/`，用于检验母版文档树派生至 **Vocs v2 (`vocs@2.14.1` + Waku 文件系统路由)** 时的工程权衡：

1. **天然物理隔离仓库根 `README.md`**：Vocs v2 默认以 `src/pages/`（可通过 `rootDir` / `srcDir` 配置）作为唯一路由扫描根，仓库根目录的 `README.md`、`package.json` 与 `scripts/` 天然不会误编译为孤岛页面，无需像 VitePress v1 那样配置 `srcExclude`。同时，任何置于 `_components/` 或 `_hooks/` 子目录下的辅助模块也会被路由器自动忽略。
2. **保留相对 `.mdx` 互链与编译期死链拦截**：Vocs 内置 `rehypeLinks` 插件会自动剥离正文链接中的 `.md` / `.mdx` 扩展名与末尾 `/index`，将其转换为无尾斜杠干净路由（Clean URLs），并在 `vocs build` 阶段默认开启 `checkDeadlinks: true` 严格校验目标文件是否存在；在生成 `llms-full.txt` 时还会将各页相对链接统一归一化为站点路径。
3. **单一 `vocs.config.ts` 集中管理侧边栏与徽章**：无需在业务文档目录内散落 `meta.json`、`_category_.json` 或 `_sidebar.md` 控制文件，所有多级分组标题、折叠态（`collapsed`）、路径作用域（Path-scoped Sidebars）与状态徽章（`badge`）统一在根目录 `vocs.config.ts` 的 `sidebar` 字段中类型安全地声明。

## 嵌套子文档入口

* [进入子文档 A：排序前缀与 URL 纯净度权衡](/04-directory/nested/01-order-and-url.mdx)
* [进入子文档 B：多级子目录与侧边栏同步机制](/04-directory/nested/02-sidebar-sync.mdx)
