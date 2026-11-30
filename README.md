# M3-Visual

微信小程序 **Material Design 3（Material You）** 视觉套件，提炼自 Cut Line 2.0，参考 Google Fit / Pixel Weather 质感：零弥散阴影、柔和 Tonal 色阶、大圆角容器、胶囊按钮、胶囊避让导航栏、原生 M3 底部 TabBar 与 1080×1440 Canvas 海报导出基座。

## 目录结构

```text
M3-Visual/
├─ tokens/
│  └─ theme.json               # 微信深浅色窗口/TabBar 主题配置
├─ styles/
│  └─ m3-base.wxss             # M3 Tonal 变量（浅色/深色）+ 卡片/按钮/表单/列表基础类
├─ utils/
│  ├─ nav.js                   # 右上角胶囊尺寸计算 + 深浅色判断与监听
│  └─ m3-canvas.js             # Canvas 2D 1080×1440 卡片导出基座与隐私相册封装
├─ components/
│  ├─ nav-bar/                 # 自定义顶部导航（胶囊自动避让 + Tonal 胶囊动作按钮）
│  └─ custom-tab-bar/          # M3 底部导航栏（水平胶囊高亮指示器 + 深浅双态图标）
├─ assets/icons/               # 通用单色图标与 TabBar 双态图标
└─ examples/
   ├─ app.json.example         # 最小 app.json 接入配置
   └─ demo-poster.js           # m3-canvas.js 调用示例
```

## 3 步快速接入新小程序

1. **复制基础文件到目标小程序 `miniprogram/`**：
   - `tokens/theme.json` → `miniprogram/theme.json`
   - `styles/m3-base.wxss` → 在 `miniprogram/app.wxss` 顶部 `@import "./styles/m3-base.wxss";`（或直接合并）
   - `utils/nav.js`、`utils/m3-canvas.js` → `miniprogram/utils/`
   - `components/nav-bar/` → `miniprogram/components/nav-bar/`
   - `components/custom-tab-bar/` → `miniprogram/custom-tab-bar/`（微信要求自定义 TabBar 必须位于根目录 `custom-tab-bar/`）
   - `assets/icons/*` → `miniprogram/images/icons/`
2. **配置 `app.json`**（参考 `examples/app.json.example`）：
   - 开启 `"navigationStyle": "custom"`、`"darkmode": true`、`"themeLocation": "theme.json"`、`"style": "v2"`
   - 在 `"tabBar"` 中开启 `"custom": true`，并在各 Tab 页 `onShow` 更新选中态：`this.getTabBar()?.setData({ selected: 0 })`
3. **在页面中使用**：
   - 顶部栏：`usingComponents: { "nav-bar": "/components/nav-bar/index" }`
   - 卡片导出：在页面底部放 `<canvas type="2d" id="posterCanvas" class="poster-offscreen"></canvas>`，调用 `m3Canvas.exportPoster(...)`（示例见 `examples/demo-poster.js`）。

## 核心设计 Token 速查

| 用途 | 浅色 (`light`) | 护眼深色 (`dark`) | CSS 变量 |
| --- | --- | --- | --- |
| 页面底色 | `#F0F4F9` | `#131314` | `--bg` |
| 卡片表面 | `#FFFFFF` | `#1E1F20` | `--card` |
| 主容器 (Hero) | `#D3E3FD` / `#041E49` | `#1A2B45` / `#D3E3FD` | `--pri-bg` / `--on-pri` |
| 次容器 (胶囊高亮) | `#C2E7FF` / `#001D35` | `#004A77` / `#C2E7FF` | `--sec-bg` / `--on-sec` |
| 强调蓝 | `#0B57D0` | `#A8C7FA` | `--blue` |
| 主/次/弱文字 | `#1F1F1F` / `#444746` / `#747775` | `#E3E3E3` / `#C4C7C5` / `#8E918F` | `--ink` / `--ink2` / `--ink3` |
