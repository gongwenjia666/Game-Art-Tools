# Game-Art-Tools

游戏美术在线工具箱 · 特效贴图处理工具包

纯前端实现，所有处理在本地浏览器完成，图片不上传服务器，输出透明 PNG 可直接进引擎。

## 在线地址

**https://gongwenjia666.github.io/Game-Art-Tools/**

## 工具列表

| 模块 | 入口 | 功能 |
|---|---|---|
| 01 刀光拉直 | `slash.html` | 用贝塞尔锚点描出刀光中心线，把透视 / S 形刀光展开为水平条带，可单独抠出刀光 |
| 02 圆形法阵提取 | `magic-circle.html` | 沿法阵外圆描点拟合椭圆，展平为正视平面，自动剔除角色等遮挡物，只输出法阵本体 |
| 03 精灵图生成 | `sprite-generator/index.html` | 视频逐帧提取为图片序列，按帧率 / 数量 / 时间间隔抽帧，合并为精灵序列图并打包下载 |
| 04 一键遮罩 | `mask-tool.html` | 图片转黑白遮罩图或 Sobel 边缘图，支持 Alpha 通道来源、羽化、扩图画布，可输出到 Alpha 通道 |
| 05 特效网格生成 | `effect-mesh/index.html` | 刀光 / 飘带 / 环形 / 球面 / 光束等特效网格，实时 3D 预览、UV 预览与旋转滚动、纹理预览，支持 OBJ / FBX 导出（第三方 MIT 项目，见 `effect-mesh/NOTICE.md`） |
| 06 Spine JSON 降级 | `spine-json-downgrade/index.html` | 读 4.3 导出的 Spine JSON，拆回 4.2 兼容 schema（统一 constraints → ik/transform/path、皮肤约束引用归位、drawOrder 首帧补 time=0），输出结构变化与丢失项报告 |
| 07 树木生成 | `proc-three-tree/zh.html`（中文）/ `index.html`（英文原版） | 程序化树木 / 植被生成：WebGL2 实时编辑枝干、叶簇、LOD 与风场，烘焙深度 impostor，导出 GLB 模型与 PBR 贴图，另有 1362 种植物预设（第三方 MIT 项目，见 `proc-three-tree/NOTICE.md`） |
| 08 程序化特效生成 | `vfx/index.html` | Three.js + WebGL 2 实时 VFX 工作台：4,930 个程序化法术 / 刀光 / 光束 / 召唤预设与 Eteru Survival 小游戏，可调参、换种子、导出 3D 模块 / shader 图集 / 图片 / 视频；已裁去其他 14 种语言，仅保留中文与 English（第三方 Apache-2.0 项目，见 `vfx/NOTICE`） |
| 09 3D 特效编辑器 | `tsubunova/index.html` | TsubuNova：粒子 + 烟雾 + 着色器节点搭 3D 特效，时间轴 / 图层可编辑；**浏览器内直接导出 Unreal Engine / Unity（Built-in、URP、HDRP）/ Godot 工程 ZIP**（本地生成、不上传，产物与桌面版逐字节一致），另有工程 JSON、便携 ZIP、视频与可编辑 PNG；已裁为仅中文与 English、中文默认（第三方 MIT 项目，见 `tsubunova/NOTICE.md`） |
| 像素化 | `pixelate.html` | 像素化 / 马赛克处理（首页暂未挂入口，可直接访问） |

## 目录结构

```
.
├── index.html              # 首页导航
├── slash.html              # 刀光拉直
├── magic-circle.html       # 圆形法阵提取
├── mask-tool.html          # 一键遮罩
├── pixelate.html           # 像素化
├── sprite-generator/       # 精灵图生成
│   ├── index.html
│   ├── app.js
│   ├── style.css
│   └── vendor/jszip.min.js # 浏览器端打包下载
├── spine-json-downgrade/   # Spine JSON 4.3 → 4.2 降级
│   ├── index.html
│   └── converter.js        # 转换逻辑（对齐桌面版 4.2 中间层处理，纯函数、可单测）
├── effect-mesh/            # 特效网格生成（Effect Mesh Generator 构建产物，MIT）
│   ├── index.html
│   ├── assets/
│   ├── LICENSE
│   └── NOTICE.md           # 来源与改动说明
├── proc-three-tree/        # 树木生成（ProcThreeTree / TreeGen Studio 分包构建，MIT）
│   ├── index.html          # 分包版入口（40 KB）
│   ├── assets/             # JS / CSS / 字体 + 1450 张缩略图（独立 webp，按需加载）
│   ├── zh.html             # 中文入口：iframe 载入 index.html + 注入语言包，可切中/英
│   ├── i18n/
│   │   ├── zh-CN.js        # 词条表（原文 → 译文）+ 动态文案正则
│   │   └── translator.js   # 运行时翻译引擎
│   ├── offline/TreeGen.html # 上游原版单文件（25 MB），仅供离线
│   ├── build.sh            # 重新构建分包版
│   ├── LICENSE
│   └── NOTICE.md           # 来源、构建方式、汉化方案与更新说明
├── vfx/                    # 程序化特效生成（Eteru-ThreeJS-VFX 构建产物，Apache-2.0）
│   ├── index.html          # 入口（中文为默认语言，可切 English）
│   ├── app.js / app.css    # esbuild 打包产物 + chunks/ 懒加载分包
│   ├── assets/             # 特效贴图、音乐、音效、缩略图
│   ├── index/              # 目录检索索引
│   ├── licenses.txt        # 第三方许可汇总
│   ├── LICENSE / NOTICE / THIRD_PARTY.md
│   └── source.zip          # 原始源码包（界面内下载）
├── tsubunova/              # 3D 特效编辑器（TsubuNova 静态构建产物，MIT）
│   ├── index.html          # 入口（中文为默认语言，可切 English）
│   ├── main.js / studio.css / audio.js / card.js / movie.js
│   ├── export.js           # 浏览器端引擎导出器（Worker，按需加载）
│   ├── tsubunova.wasm / tsubunova-hd.wasm
│   ├── examples/           # 示例工程
│   ├── LICENSE / NOTICE.md / SOUND-CREDITS.txt
├── tests/                  # 精度测试脚本
└── _dev/                   # 开发期调试脚本与中间产物，非工具本体
```

### 06 Spine JSON 降级说明

- 输入：Spine 4.3 导出的 JSON（`skeleton.spine = 4.3`），也接受更早版本做通用整理
- 输出：4.2 兼容 JSON（`skeleton.spine = 4.2.11`），可直接被 4.2 运行时读取，或交给桌面版 `SpineSkeletonDataConverter` 继续降到 3.7 / 3.8
- 已覆盖：4.3 统一 `constraints` 数组按类型拆回 `ik` / `transform` / `path`；变换、路径的混合字段按 `properties` 默认 100% 规则还原；皮肤里的约束引用按名字归位；`drawOrder` 首帧补 `time=0`；递归清除 `null`
- 明确不做：物理约束（4.3 结构无法映射）、`slider`、`inherit` 时间轴、裁剪附件 `convex/inverse` 等 4.3 独有内容——这些会在报告里逐项列出，不会静默丢弃
- 转换逻辑与桌面工具 `Spine43BatchConverter` 的 4.2 中间层逐函数对齐，并用 100 组随机生成的 4.3 JSON 与其 Python 实现做过逐字段对拍（结果完全一致）

### 07 树木生成说明

- 来源：`SamG-Coder/ProcThreeTree`（TreeGen Studio）v2.14.0，MIT，Fork 在 `gongwenjia666/ProcThreeTree`
- 集成形态：用上游源码做**分包构建**（`vite build`，仅把 `assetsInlineLimit` 设为 0），业务代码零改动，产物见 `build.sh`
- 能力：程序化生成树木与植被网格，实时调枝干走向、叶簇分布、LOD 与风场，烘焙可重打光的深度 impostor，导出 GLB / PBR 贴图；另带 1362 种植物预设、54 个景物与 25 组岩石
- 体积：入口 HTML 40 KB，首屏 gzip 约 2.8 MB；1583 张缩略图拆成独立 webp 按需加载（上游单文件版 25 MB，gzip 仍 16.7 MB，手机上要等十几秒）
- 更新：`cd proc-three-tree && bash build.sh`，重新构建 `index.html` + `assets/`；语言包不用动
- 注意：建议走 `http://` 静态服务器，`file://` 下只有 `offline/TreeGen.html` 能直接用
- 汉化：**不改上游产物**，中文界面由 `zh.html` + `i18n/` 在运行时覆盖，左下角「中 / EN」一键切换，选择记在本地。词条没覆盖到的文案原样保留英文，往 `i18n/zh-CN.js` 里补一行即可

## 本地运行

无需构建，直接起个静态服务器即可（推荐，避免 `file://` 下的跨域限制）：

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

## 部署

仓库已开启 GitHub Pages，`main` 分支根目录即发布源，推送后自动构建。
