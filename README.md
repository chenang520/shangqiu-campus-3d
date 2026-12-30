# 商丘学院 · 数字孪生校园

在浏览器中漫游 3D 校园的数字孪生网页：支持四季与雪景、航拍实景对照、校园片场自动成片、集章打卡与航拍巡游。

> **v2 秒开架构**：首屏关键路径仅约 **260 KB（gzip）**，实景照片与贴图外置、按需加载；同时保留 24 MB 单文件离线版，断网也能双击打开。

## 在线体验

> **https://chenang520.github.io/shangqiu-campus-3d/**

（建议使用 Chrome / Edge 最新版并开启硬件加速；首次打开约加载 2 MB 资源，之后再次访问会走缓存）

## 界面预览

### 鸟瞰全景
![鸟瞰全景](screenshots/01-bird-view.jpg)

### 四季校园

| 春 | 夏 |
|:---:|:---:|
| ![春](screenshots/02-spring.jpg) | ![夏](screenshots/03-summer.jpg) |
| **秋** | **冬 · 雪景** |
| ![秋](screenshots/04-autumn.jpg) | ![冬 · 雪景](screenshots/05-winter-snow.jpg) |

## 视频演示

> 点击封面即可播放（仓库内为 720p 网页压缩版，时长约 30 秒）

### 商丘学院 · 灯火映雪
[![商丘学院·灯火映雪](screenshots/poster-lights.jpg)](videos/snow-night-lights.mp4)

### 商丘学院 · 雪夜漫游
[![商丘学院·雪夜漫游](screenshots/poster-tour.jpg)](videos/snow-night-tour.mp4)

## 功能亮点

- **3D 校园漫游**：Three.js / WebGL 渲染的校园三维场景，支持自由旋转、缩放、平移浏览
- **航拍实景对照**：三维模型与校园航拍实景一一对照，可切换查看
- **校园片场**：可按镜头顺序自动生成短片，支持横屏 16∶9 / 竖屏 9∶16、多种每镜时长与纯净画面模式，并可下载成片
- **雪景模式**：一键切换雪景效果，支持雪景与航拍对照
- **集章打卡**：在校园各点位打卡集章，增加探索趣味
- **保存照片**：随时把当前视角保存为图片

## 使用方法

### 方式一：在线访问（推荐）

直接打开：**https://chenang520.github.io/shangqiu-campus-3d/**

### 方式二：离线打开（单文件版）

下载 [`offline/shangqiu-campus-3d-offline.html`](offline/shangqiu-campus-3d-offline.html)（约 24 MB，脚本、模型、贴图、照片全部内嵌），双击用 Chrome / Edge 打开即可，无需联网、无需服务器。

> 在线版采用「小首屏 + 外置资源」架构，加载更快、可缓存、可按需加载；完全离线（如拷贝到 U 盘、微信发送文件）时请使用单文件版。

### 方式三：本地运行在线版

```bash
python -m http.server 8000
# 浏览器打开 http://127.0.0.1:8000/
```

> 在线版通过相对路径加载 `app.js`、`photos/`、`textures/`，需经 HTTP 访问；直接双击 `index.html`（`file://`）会加载失败。

## 仓库结构

```
.
├── index.html          # 优化版首屏：样式 + 启动加载页 + 预加载（约 52 KB，gzip 约 20 KB）
├── app.js              # 3D 引擎与业务逻辑（约 788 KB，gzip 约 241 KB，可独立缓存）
├── photos/             # 50 张实景照片 WebP（约 5.1 MB，点开实景对照/对应机位才加载）
├── textures/           # 7 张程序贴图 WebP（天空/砖/路面等，约 1.0 MB，启动后异步加载）
├── offline/            # 离线单文件版（约 24 MB，全内嵌，双击即开）
├── screenshots/        # 界面截图与视频封面
├── videos/             # 两段雪夜演示视频（720p 网页压缩版）
├── OPTIMIZATION.md     # 优化说明：从 23 MB 单文件到“秒开”架构的改动与数据
└── README.md
```

## 性能优化说明（v2）

| 指标 | 旧版（单文件） | 优化版 |
|---|---|---|
| 首屏关键路径 | 23.4 MB（必须全下完才有画面） | **约 260 KB（gzip）** |
| 启动等待 | 空白 + 无提示 | 品牌启动页：阶段进度条、慢网提示、失败重试（脚本加载失败自动重试 1 次） |
| 照片 | 随 HTML 一起下载 | 24px 模糊占位 + 按需加载 |
| 缓存 | 整页不可分缓存 | `app.js`、每张图片独立缓存 |

详细改动见 [OPTIMIZATION.md](OPTIMIZATION.md)。

## 说明

- 页面内的校外链接（学校官网、OpenStreetMap 版权页）仅在点击时跳转，不影响使用
- 建议使用 Chrome / Edge / Safari 最新版本访问
- 本页面为教学与展示用途的校园数字孪生作品
