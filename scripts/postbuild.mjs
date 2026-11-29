import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicOutDir = path.join(rootDir, 'dist', 'public')

if (!fs.existsSync(publicOutDir)) {
  throw new Error(`[postbuild] Expected static output directory not found: ${publicOutDir}`)
}

// 1. Ensure .nojekyll exists at static output root for GitHub Pages (_assets / RSC chunks)
fs.writeFileSync(path.join(publicOutDir, '.nojekyll'), '')

// 2. Mirror generated /assets/md/**/*.md twins to root-relative /**/*.md so static hosts
//    (GitHub Pages / preview-all.mjs) serve `<link rel="alternate" type="text/markdown">` directly!
const assetsMdDir = path.join(publicOutDir, 'assets', 'md')
if (fs.existsSync(assetsMdDir)) {
  function mirrorMd(srcDir, relDir = '') {
    for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
      const srcFull = path.join(srcDir, ent.name)
      const relPath = relDir ? path.join(relDir, ent.name) : ent.name
      if (ent.isDirectory()) {
        mirrorMd(srcFull, relPath)
      } else if (ent.isFile() && ent.name.endsWith('.md')) {
        const destFull = path.join(publicOutDir, relPath)
        fs.mkdirSync(path.dirname(destFull), { recursive: true })
        fs.copyFileSync(srcFull, destFull)
      }
    }
  }
  mirrorMd(assetsMdDir)
}

// 3. Strict zero-CDN / zero-Google-Fonts audit across all built HTML & CSS files
const forbiddenRe = /googleapis|gstatic|jsdelivr|unpkg|cdnjs/i
const violations = []

function auditFiles(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) {
      auditFiles(full)
    } else if (ent.isFile() && (ent.name.endsWith('.html') || ent.name.endsWith('.css'))) {
      const content = fs.readFileSync(full, 'utf-8')
      const m = content.match(forbiddenRe)
      if (m) {
        violations.push(`${path.relative(publicOutDir, full)} -> matched "${m[0]}"`)
      }
    }
  }
}

auditFiles(publicOutDir)
if (violations.length > 0) {
  throw new Error(`[postbuild] Zero-CDN violation detected:\n${violations.join('\n')}`)
}

console.log('[postbuild] ✓ Verified dist/public (.nojekyll + .md twins + 0 external CDN/Google Fonts)')
