# 商丘学院 · 数字孪生校园

一个单文件、可离线运行的 3D 数字孪生校园网页：双击 `index.html` 即可在浏览器中打开，无需安装任何依赖，也无需联网加载外部库（全部脚本、模型数据与实景贴图已内嵌在文件内）。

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

直接打开 GitHub Pages 地址：

> **https://chenang520.github.io/shangqiu-campus-3d/**

仓库主页：https://github.com/chenang520/shangqiu-campus-3d

### 方式二：本地打开

1. 下载本仓库的 `index.html`
2. 用 Chrome / Edge 等现代浏览器双击打开即可（建议使用独立显卡或较新的电脑，以获得流畅的 3D 体验）

### 仓库结构

```
.
├── index.html          # 3D 数字孪生校园网页（单文件，可直接双击打开）
├── screenshots/        # 界面截图与视频封面
├── videos/             # 演示视频（720p 网页压缩版，点击 README 中的封面播放）
└── README.md
```

## 说明

- 页面内的校外链接（学校官网、OpenStreetMap 版权页）仅在点击时跳转，不影响离线运行
- 建议使用 Chrome / Edge / Safari 最新版本访问
- 本页面为教学与展示用途的校园数字孪生作品
