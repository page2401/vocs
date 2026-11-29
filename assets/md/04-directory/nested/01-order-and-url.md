# 嵌套子页 A：排序前缀与 URL 纯净度权衡

在 `src/pages/04-directory/nested/` 目录中，物理文件命名为 `01-order-and-url.mdx` 以保证在 Git 仓库与代码编辑器文件树中按阅读先后顺序排列。Vocs v2 底层采用 Waku 文件系统路由（`fsRouterTypegen` 自动生成 `src/pages.gen.ts` 路由类型表），物理路径直接一对一映射为线上无后缀 Clean URL `/vocs/04-directory/nested/01-order-and-url`，同时保留离线编辑器可直接点击跳转的 `./02-sidebar-sync.mdx` 相对路径体验。

* [返回上级：《04. 目录结构与路由取舍》](/04-directory/index.mdx)
* [下一篇：《嵌套子页 B：多级子目录与侧边栏同步机制》](/04-directory/nested/02-sidebar-sync.mdx)
