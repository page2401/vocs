# `@page2401/vocs` — Vocs v2 (`2.14.1`) Benchmark Submodule

Derived benchmark subsite for [`page2401.github.io`](https://page.2401.xyz/), built with **Vocs v2 (`vocs@2.14.1`)** + **Vite 8 (`8.4.0` · Rolldown)** + **Waku (`1.0.0-rc.5` · React 19 Server Components)** in `renderStrategy: 'full-static'` mode under `basePath: '/vocs'`.

## Locked Stack

- **`vocs@2.14.1`** + **`waku@1.0.0-rc.5`** + **`react@19.3.1`** + **`vite@8.4.0`**
- **Agent-First Outputs**: `/llms.txt`, `/llms-full.txt`, `/markdown-manifest.json`, and per-page `.md` twins
- **Diagrams**: Built-in **`ondine@0.0.3`** (Rust Wasm build-time Mermaid → `<svg>`, zero client Mermaid JS)
- **Math**: **`remark-math@6.0.0`** + **`rehype-katex@7.0.1`** + locally bundled **`katex@0.19.1`** CSS & `.woff2` fonts (100% zero external CDN / zero Google Fonts)
- **Code Blocks & Search**: **`shiki@3.23.0`** + TypeScript `twoslash` + **`@vocs/twoslash-rust@0.1.0`**, offline **`minisearch@7.2.0`** index (`assets/search-index-<hash>.json`)

## Commands

```bash
npm ci
npm run dev
npm run build   # outputs static site to dist/public
```
