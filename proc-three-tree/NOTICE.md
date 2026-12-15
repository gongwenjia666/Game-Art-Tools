# 来源与授权 / Attribution

本目录（`proc-three-tree/`）为第三方开源项目的**构建产物**（单文件版本），集成到 Game-Art-Tools 工具箱中。

- 项目：ProcThreeTree / TreeGen Studio
- 作者：SamG-Coder 及贡献者
- 原仓库：https://github.com/SamG-Coder/ProcThreeTree
- 原在线版：https://samg-coder.github.io/ProcThreeTree/
- 本仓库 Fork：https://github.com/gongwenjia666/ProcThreeTree
- 集成版本：2.14.0
- 集成依据的上游提交：`e4a70d1`（2026-12-15，`Fit procedural roots to props and slopes and group inspector controls`）
- 许可证：MIT（见同目录 `LICENSE`）

## 改动说明

**功能逻辑与交互未做任何改动**，本目录只放上游自带的单文件构建产物：

1. 上游 `index.html` 即 `npm run build:pages` 产出的独立单文件 `TreeGen.html`（Three.js、字体、图标、样式全部内联，约 25 MB），运行时不请求任何外部资源，因此无需像 `effect-mesh/` 那样改 `base` 路径——直接放在子目录下即可打开。
2. 文件原名 `TreeGen.html`，本站统一按目录入口约定重命名为 `index.html`，内容逐字节未变。
3. 中文界面由**独立的语言包**提供，不在 `index.html` 里改一个字（见下节）。

## 汉化：独立语言包（不改上游产物）

中文界面不是重新构建的产物，而是运行时覆盖层，三个文件即可：

| 文件 | 作用 |
|---|---|
| `zh.html` | 入口壳页面：用 iframe 载入 `index.html`，注入语言包，左下角一个「中 / EN」开关，选择记在 `localStorage` |
| `i18n/zh-CN.js` | **词条表**：`"界面原文": "译文"`，外加 `__rules` 正则规则处理带数字的动态文案（如 `12 instances` → `12 个实例`） |
| `i18n/translator.js` | 翻译引擎：改写文本节点与 `title` / `placeholder` / `aria-label` / `alt`，用 `MutationObserver` 跟随面板重绘，可随时开关 |

- 取词不到的地方**原样保留英文**，所以词条表可以按需慢慢补，不会出现空白或乱码。
- 汉化只作用于渲染后的 DOM，上游 JS 里的数值、导出格式、物种学名等专业标识符保持原样（`GLB`、`PBR`、`Quercus robur` 等）。
- 上游升级时只需替换 `index.html`，`zh.html` 与 `i18n/` 不用动；万一上游大改文案，把新出现的英文补进 `zh-CN.js` 即可。
- 当前词条约 460 条，覆盖顶栏、工作区菜单、导出菜单、设置面板、属性面板分区与字段、资产库类型/变体/排序、主要悬浮提示。

## 已知行为

- 首次加载需要下载约 25 MB 的 HTML，建议通过 `http://` 静态服务器访问，`file://` 下部分浏览器会因内存/同源策略表现异常。
- 界面里的 `docs`、`Engine kit`、`Offline Studio` 等链接指向上游站点与 Release，属于正常外链，不是本仓库缺失的资源。
- `index.html` 是英文原版直连入口；中文版走 `zh.html`。若在 iframe 里用全屏 / 下载功能，壳页面已放开 `allow="fullscreen; clipboard-write; downloads"`。

## 更新方式

上游更新后，重新拉取单文件构建并覆盖本目录即可（保留 `LICENSE` 与本文件）：

```bash
git clone --depth 1 https://github.com/gongwenjia666/ProcThreeTree.git
cp ProcThreeTree/index.html proc-three-tree/index.html
cp ProcThreeTree/LICENSE proc-three-tree/LICENSE
```

如需自行构建：

```bash
git clone https://github.com/SamG-Coder/ProcThreeTree.git
cd ProcThreeTree && npm ci
npm run build:pages     # 产出 dist/TreeGen.html 并复制为根目录 index.html
```