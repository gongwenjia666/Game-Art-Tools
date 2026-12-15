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
3. 未做中文本地化，界面语言与上游一致（英文）。

## 已知行为

- 首次加载需要下载约 25 MB 的 HTML，建议通过 `http://` 静态服务器访问，`file://` 下部分浏览器会因内存/同源策略表现异常。
- 界面里的 `docs`、`Engine kit`、`Offline Studio` 等链接指向上游站点与 Release，属于正常外链，不是本仓库缺失的资源。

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