# 嵌套子页 B：多级子目录与侧边栏同步机制

在纯 Markdown 母版仓库中，新增一篇子目录文档无需修改任何外部配置文件；而派生到 **Vocs v2** 后，路由发现与 `llms.txt` 语料收录完全自动完成，侧边栏展示顺序与中文分组名则由根目录单一 `vocs.config.ts` 的 `sidebar` 数组显式控制——既避免了自动生成侧边栏直接暴露英文文件夹名 `nested` 的尴尬，也保持了 `src/pages/` 目录内零配置元数据污染。

* [返回上一篇：《嵌套子页 A：排序前缀与 URL 纯净度权衡》](/04-directory/nested/01-order-and-url.mdx)
* [返回上级：《04. 目录结构与路由取舍》](/04-directory/index.mdx)
