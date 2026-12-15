# 来源与授权 / Attribution

本目录（`proc-three-tree/`）为第三方开源项目的**构建产物**，集成到 Game-Art-Tools 工具箱中。

- 项目：ProcThreeTree / TreeGen Studio
- 作者：SamG-Coder 及贡献者
- 原仓库：https://github.com/SamG-Coder/ProcThreeTree
- 原在线版：https://samg-coder.github.io/ProcThreeTree/
- 本仓库 Fork：https://github.com/gongwenjia666/ProcThreeTree
- 集成版本：2.14.0
- 集成依据的上游提交：`e4a70d1`（2026-12-15，`Fit procedural roots to props and slopes and group inspector controls`）
- 许可证：MIT（见同目录 `LICENSE`）

## 目录结构

```
proc-three-tree/
├── index.html        # 分包版入口（上游 vite build 产物）
├── assets/           # JS / CSS / 字体 / 1450 张资产缩略图（独立 webp）
├── zh.html           # 中文入口：iframe 载入 index.html + 注入语言包
├── i18n/             # 语言包（zh-CN.js 词条表 + translator.js 引擎）
├── offline/
│   └── TreeGen.html  # 上游原版单文件（25 MB），离线用
├── build.sh          # 重新构建分包版的脚本
├── LICENSE
└── NOTICE.md
```

## 为什么不用上游那个单文件

上游 `npm run build:pages` 产出的 `TreeGen.html` 把 1583 张资产缩略图以 base64 内联进 JS，整包 25 MB，GitHub Pages gzip 后仍有 **16.7 MB**（base64 的 WebP 几乎压不动），手机打开要等十几秒，而且必须先解析完这 25 MB HTML 才能出界面。

改成**分包版**后的差异：

| 指标 | 上游单文件 | 本目录分包版 |
|---|---|---|
| 首页 HTML | 25 MB | 40 KB |
| 首屏传输（gzip） | ≈ 16.7 MB | ≈ 2.8 MB（HTML 10 KB + CSS 24 KB + JS 2.7 MB） |
| 资产缩略图 | 全部内联，跟首屏一起下载 | 独立 webp，只加载视口附近的（首屏约 20 张 / 200 KB） |
| 后续访问 | 每次重复拉 16.7 MB | JS/CSS 带 hash 强缓存，命中后基本秒开 |

## 改动说明

- **业务代码零改动**：只加了一份 `vite.pages.config.js`，把 `assetsInlineLimit` 设为 `0`（`base` 仍为相对路径 `./`），让缩略图从 base64 变回独立文件；其余沿用上游 `vite.config.js`。
- 构建脚本见 `build.sh`；上游更新后重跑一次即可，`zh.html` 与 `i18n/` 不用动。
- `offline/TreeGen.html` 是上游原版单文件，逐字节未改，仅作离线备份，页面不引用它（也可直接去上游 Release 下载）。

## 汉化：独立语言包（不改上游产物）

中文界面不是重新构建的产物，而是运行时覆盖层：

| 文件 | 作用 |
|---|---|
| `zh.html` | 入口壳页面：用 iframe 载入 `index.html`，注入语言包，左下角一个「中 / EN」开关，选择记在 `localStorage` |
| `i18n/zh-CN.js` | **词条表**：`"界面原文": "译文"`，外加 `__rules` 正则规则处理带数字的动态文案（如 `12 instances` → `12 个实例`） |
| `i18n/translator.js` | 翻译引擎：改写文本节点与 `title` / `placeholder` / `aria-label` / `alt`，用 `MutationObserver` 跟随面板重绘，可随时开关 |

- 取词不到的地方**原样保留英文**，词条表可按需补充，不会出现空白或乱码。
- 专业标识符保持原样（`GLB`、`PBR`、`Quercus robur` 等）。
- 当前词条约 460 条，覆盖顶栏、工作区菜单、导出菜单、设置面板、属性面板分区与字段、资产库类型/变体/排序、主要悬浮提示。

## 已知行为

- 建议通过 `http://` 静态服务器访问；`file://` 下只有 `offline/TreeGen.html` 可用，`index.html`（分包版）会因跨域限制加载不到 assets。
- 界面里的 `docs`、`Engine kit`、`Offline Studio` 等链接指向上游站点与 Release，属于正常外链。
- 壳页面已放开 `allow="fullscreen; clipboard-write; downloads"`，便于在 iframe 里用全屏与导出下载。

## 更新方式

```bash
cd proc-three-tree
bash build.sh                  # 默认拉 SamG-Coder/ProcThreeTree
# 或用自己的 fork：bash build.sh https://github.com/gongwenjia666/ProcThreeTree.git
```

只补翻译的话直接改 `i18n/zh-CN.js`，不需要重新构建。

需要刷新离线单文件时：

```bash
git clone --depth 1 https://github.com/gongwenjia666/ProcThreeTree.git
cp ProcThreeTree/index.html proc-three-tree/offline/TreeGen.html
```