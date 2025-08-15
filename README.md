# 贪食蛇小程序（WeChat Mini Program）

一个基于微信小程序原生框架实现的贪食蛇游戏。

## 运行方式

1. 安装并打开「微信开发者工具」。
2. 选择「导入项目」，项目路径指向本仓库目录：`/workspace`。
3. AppID 选择「测试号」或保持 `touristappid`（仅限本地预览）。
4. 导入后，在左侧页面列表选择 `pages/index/index`，点击上方「预览」或直接在工具中运行。

## 操作说明

- 点击「开始」开始游戏，「暂停」暂停，「重开」重新开始。
- 在手机端通过滑动手势改变移动方向；开发者工具里可使用触控模拟滑动。

## 目录结构

- `app.json` / `app.js` / `app.wxss`: 全局配置与样式
- `pages/index/`: 游戏主页
  - `index.wxml`/`index.wxss`/`index.js`/`index.json`
- `project.config.json`: 微信小程序项目配置
- `sitemap.json`: 站点地图（可选）

## 备注

- 分辨率：画布大小设置为 320×320 像素，网格 16×16，每格 20 像素。
- 分数会存储在本地缓存 `bestScore` 中。
