# NOTICE — 本目录相对上游的改动

上游项目：TsubuNova — <https://github.com/HarukiExplorer/TsubuNova>
版本：v5.0.1（源码快照 2026-12-21）
许可证：MIT（见同目录 `LICENSE`）
本目录内容：上游 `scripts/build-demo.mjs` 生成的静态 demo 构建产物。

修改（2026-12-25，gongwenjia666）：

1. **语言裁剪**：只保留 `zh-CN` 与 `en`，删除 `web/locales/ja.mjs`、`web/locales/ko.mjs`
   及对应的日文/韩文文档；`web/index.html` 的语言下拉只保留「简体中文」「English」两项，
   中文在前。
2. **默认语言改为简体中文**：`web/i18n.mjs` 的初始语言与回退语言由 `en` 改为 `zh-CN`。
3. **资源路径改为相对路径**（部署在子目录 `/tsubunova/` 所需）：`index.html` 引用的
   `main.js` / `studio.css` / `mark.svg`，以及 wasm、`examples/`、`gas.wgsl`、`foley.wav`
   与三个 Worker（`audio.js` / `movie.js` / `card.js`）的加载地址。
4. 未包含 Cloudflare 专用的 `_headers`（GitHub Pages 不支持自定义响应头）。
5. 其余功能、素材、着色器与导出逻辑未改动。

原始许可证与素材署名文件（`LICENSE`、`SOUND-CREDITS.txt`）随构建产物一并保留。
