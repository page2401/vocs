import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'
import { visit } from 'unist-util-visit'
import { defineConfig } from 'vocs/config'

/**
 * Shields `remark-math` AST nodes from Vocs's built-in `rehypeShiki` (which runs
 * before user `rehypePlugins` with `fallbackLanguage: 'plaintext'` and would
 * otherwise turn `<pre><code class="language-math math-display">` into plain code).
 * `rehype-katex` matches `.math-display` / `.math-inline` directly, while
 * `remark-stringify` (`llms.txt` / search pipeline) still serializes `math` &
 * `inlineMath` nodes back to clean `$$...$$` / `$...$` LaTeX.
 */
function remarkMathForVocs() {
  return (tree: any) => {
    visit(tree, (node: any) => {
      if (node.type === 'math') {
        node.data = {
          ...node.data,
          hName: 'div',
          hProperties: { className: ['math', 'math-display'] },
          hChildren: [{ type: 'text', value: node.value }],
        }
      } else if (node.type === 'inlineMath') {
        node.data = {
          ...node.data,
          hName: 'span',
          hProperties: { className: ['math', 'math-inline'] },
          hChildren: [{ type: 'text', value: node.value }],
        }
      }
    })
  }
}

const portalThemeSyncScript = `(function(){
  if (typeof window === 'undefined' || window.__vocsPortalThemeSynced) return;
  window.__vocsPortalThemeSynced = true;
  var el = document.documentElement;
  var syncing = false;
  function applyTheme(t, persistVocs) {
    if (t !== 'light' && t !== 'dark') return;
    if (syncing) return;
    syncing = true;
    try {
      if (el.getAttribute('data-vocs-theme') !== t) el.setAttribute('data-vocs-theme', t);
      if (el.style.colorScheme !== t) el.style.colorScheme = t;
      if (el.getAttribute('data-theme') !== t) el.setAttribute('data-theme', t);
      el.classList.toggle('dark', t === 'dark');
      if (persistVocs) localStorage.setItem('vocs-theme', t);
    } catch (_) {}
    syncing = false;
  }
  try {
    var attrTheme = el.getAttribute('data-theme');
    var portalStored = localStorage.getItem('page2401-theme');
    var vocsStored = localStorage.getItem('vocs-theme');
    var initial = (attrTheme === 'dark' || attrTheme === 'light')
      ? attrTheme
      : el.classList.contains('dark')
        ? 'dark'
        : (portalStored === 'dark' || portalStored === 'light')
          ? portalStored
          : (vocsStored === 'dark' || vocsStored === 'light')
            ? vocsStored
            : (el.getAttribute('data-vocs-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    applyTheme(initial, true);
  } catch (_) {}
  var obs = new MutationObserver(function(mutations) {
    if (syncing) return;
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i];
      if (m.attributeName === 'data-theme') {
        var dt = el.getAttribute('data-theme');
        if (dt === 'dark' || dt === 'light') { applyTheme(dt, true); return; }
      }
      if (m.attributeName === 'class') {
        var isDark = el.classList.contains('dark');
        var cur = el.getAttribute('data-vocs-theme');
        if ((isDark && cur !== 'dark') || (!isDark && el.getAttribute('data-theme') === 'light' && cur !== 'light')) {
          applyTheme(isDark ? 'dark' : 'light', true);
          return;
        }
      }
      if (m.attributeName === 'data-vocs-theme' || m.attributeName === 'style') {
        var vt = el.style.colorScheme === 'dark' || el.style.colorScheme === 'light'
          ? el.style.colorScheme
          : el.getAttribute('data-vocs-theme');
        if (vt === 'dark' || vt === 'light') { applyTheme(vt, false); return; }
      }
    }
  });
  obs.observe(el, { attributes: true, attributeFilter: ['data-theme', 'class', 'data-vocs-theme', 'style'] });
})();`

export default defineConfig({
  title: 'Vocs v2 基准站',
  titleTemplate: '%s · Vocs v2 基准站',
  description:
    'page2401 静态网站生成对比平台 Vocs v2 (2.14.1) 派生子站：Vite 8 + Waku React 19 RSC + Ondine Rust Mermaid + Agent-First llms.txt',
  basePath: '/vocs',
  baseUrl: 'https://page.2401.xyz/vocs',
  renderStrategy: 'full-static',
  iconUrl: '/icon.svg',
  accentColor: 'light-dark(#2563eb, #60a5fa)',
  head: {
    base: false,
    script: [
      {
        children: portalThemeSyncScript,
      },
    ],
  },
  editLink: {
    link: 'https://github.com/page2401/vocs/edit/main/src/pages/:path',
    text: '在 GitHub 上编辑此页',
  },
  socials: [
    { icon: 'github', link: 'https://github.com/page2401/vocs' },
  ],
  topNav: [
    { text: '00. 概览', link: '/' },
    { text: '01. 标注', link: '/01-annotations' },
    { text: '02. 图表', link: '/02-diagrams' },
    { text: '03. 公式', link: '/03-math' },
    { text: '04. 目录', link: '/04-directory', match: '/04-directory' },
    { text: '05. 代码块', link: '/05-code-blocks' },
  ],
  sidebar: [
    {
      text: '基准测试套件 (Vocs v2.14.1)',
      collapsed: false,
      items: [
        {
          text: '00. 概览与版本档案',
          link: '/',
          badge: { text: 'v2.14.1', variant: 'tip' },
        },
        { text: '01. 专属标注与元数据', link: '/01-annotations' },
        {
          text: '02. 流程图与时序图',
          link: '/02-diagrams',
          badge: { text: 'Ondine', variant: 'success' },
        },
        { text: '03. 数学公式排版', link: '/03-math' },
        {
          text: '04. 目录结构与路由取舍',
          link: '/04-directory',
          collapsed: false,
          items: [
            {
              text: '嵌套子页 A：排序前缀与 URL 纯净度',
              link: '/04-directory/nested/01-order-and-url',
            },
            {
              text: '嵌套子页 B：多级子目录与侧边栏同步',
              link: '/04-directory/nested/02-sidebar-sync',
            },
          ],
        },
        {
          text: '05. 高阶代码块与语法高亮',
          link: '/05-code-blocks',
          badge: { text: 'Twoslash', variant: 'info' },
        },
      ],
    },
  ],
  markdown: {
    remarkPlugins: [remarkMath, remarkMathForVocs],
    rehypePlugins: [rehypeKatex],
  },
})
