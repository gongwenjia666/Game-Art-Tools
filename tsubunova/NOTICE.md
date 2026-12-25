# NOTICE — 本目录相对上游的改动

上游项目：TsubuNova — <https://github.com/HarukiExplorer/TsubuNova>
版本：v5.0.1（源码快照 2026-12-21）
许可证：MIT（见同目录 `LICENSE`）
本目录内容：上游 `scripts/build-demo.mjs` 生成的静态 demo 构建，另加一个浏览器端引擎导出器。

## 一、语言与部署（2026-12-25）

1. **语言裁剪**：只保留 `zh-CN` 与 `en`，删除 `web/locales/ja.mjs`、`ko.mjs` 及日文/韩文文档；
   语言下拉只保留「简体中文」「English」两项，中文在前。
2. **默认语言改为简体中文**：`web/i18n.mjs` 的初始语言与回退语言由 `en` 改为 `zh-CN`。
3. **资源路径改为相对路径**（部署在子目录 `/tsubunova/` 所需）：`main.js`、`studio.css`、`mark.svg`、
   wasm、`examples/`、`gas.wgsl`、`foley.wav` 与三个 Worker（`audio.js` / `movie.js` / `card.js`）。
4. 未包含 Cloudflare 专用 `_headers`（GitHub Pages 不支持自定义响应头）。

## 二、在线引擎导出（2026-12-25）

上游 demo 只能导出工程 JSON / 便携 ZIP / 视频 / 可编辑 PNG，UE、Unity、Godot 的工程导出只在桌面版
（本地 Node 服务）可用。这里把桌面版的生成器编译进浏览器：

1. `demo/export-worker.mjs`：`export.js` 的入口，在 Web Worker 里调用上游 `lib/export.mjs` 的 `archive()`，
   与桌面版共用同一份生成代码，不重写引擎模板逻辑。
2. `demo/shims/`：把三处 Node 专有调用换成浏览器实现 ——
   `node:fs` → 打包期嵌入的模板资源表（`demo/export-assets.mjs`，35 个模板 + LICENSE）；
   `node:crypto` → 同步 SHA-256；`node:zlib` → 只保留 ZIP 需要的 CRC-32（工程包按 stored 存储，不压缩）。
   `buffer` 用官方 polyfill 注入为全局 `Buffer`。
3. `scripts/gen-export-assets.mjs`：生成模板资源表；`scripts/build-demo.mjs` 增加 `export.js` 构建目标
   （1.1 MB，按需加载，只在点导出时才拉取）。
4. UI：`demo/editor.mjs` 的导出对话框新增 Unreal Engine 5 / Unity 6 / Godot 4 .NET 三项与 Unity 管线选择，
   `web/locales/*` 增加对应的状态文案。
5. **等价性验证**：同一示例工程（AuroraWeave）在桌面版 `archive()` 与浏览器 `export.js` 下产出的
   UE / Unity / Godot 三个 ZIP 逐字节一致（md5 相同）；也用无头 Chrome 实际点击导出，下载文件同样一致。

仍未包含：序列帧图集导出、质量检查、Live Link、AI 直连与 MCP（这些仍需下载版）。
