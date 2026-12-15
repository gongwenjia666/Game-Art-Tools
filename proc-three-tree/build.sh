#!/usr/bin/env bash
# 重新构建 ProcThreeTree 的「分包版」产物（本目录 index.html + assets/）
#
# 上游默认把 1583 张资产缩略图 base64 内联进 JS，单文件 25 MB、gzip 后仍有 16 MB，
# 手机打开要等很久。这里用 assetsInlineLimit=0 把缩略图拆成独立 webp 随需加载，
# 首屏只需 index.html(40 KB) + CSS(109 KB) + JS(7.1 MB，gzip 2.7 MB)。
#
# 用法：bash build.sh [上游仓库地址]
set -euo pipefail

UPSTREAM="${1:-https://github.com/SamG-Coder/ProcThreeTree.git}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "==> 克隆上游 $UPSTREAM"
git clone --depth 1 "$UPSTREAM" "$WORK/src"

cat > "$WORK/src/vite.pages.config.js" <<'CONF'
import { readFileSync } from 'node:fs'
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url)))
export default {
  plugins: [
    {
      name: 'studio-version',
      transformIndexHtml: {
        order: 'pre',
        handler(html) { return html.replaceAll('TREEGEN_VERSION_TOKEN', version) },
      },
    },
  ],
  root: 'editor',
  base: './',
  build: { outDir: '../dist-pages', emptyOutDir: true, assetsInlineLimit: 0 },
}
CONF

echo "==> 安装依赖并构建"
cd "$WORK/src"
npm ci --no-audit --no-fund
npx vite build --config vite.pages.config.js

echo "==> 覆盖产物（保留 zh.html / i18n / offline / LICENSE / NOTICE.md）"
rm -rf "$HERE/assets"
cp "$WORK/src/dist-pages/index.html" "$HERE/index.html"
cp -r "$WORK/src/dist-pages/assets" "$HERE/assets"

echo "==> 完成：$(du -sh "$HERE" | cut -f1)"