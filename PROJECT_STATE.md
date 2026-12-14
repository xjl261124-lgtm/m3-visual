# PROJECT_STATE — M3-Visual 微信小程序视觉套件

> 最后更新：2026-12-14 | 当前状态：维护中 | 最近执行 Agent：Antigravity

## 1. 路径与仓库
- **工作区 / Git 根目录**：`E:\antigravity\M3-Visual`
- **GitHub 仓库**：`https://github.com/xjl261124-lgtm/m3-visual`
- **接入验证参考**：参见 `README.md` 与 `examples/app.json.example`、`examples/demo-poster.js`

## 2. 目标与不可违背的铁律
- **核心定位**：提炼自 Cut Line 2.0 的微信小程序 **Material Design 3（Material You）** 零依赖视觉套件，提供浅/深双态 Tonal 色阶变量、右上角胶囊自动避让顶部栏、M3 水平胶囊指示器底部 TabBar 以及 `1080×1440` Canvas 2D 海报导出基座。
- **架构红线**：
  - 保持零第三方重依赖、纯原生 WXML/WXSS/JS 即拷即用，不耦合任何具体小程序的业务接口或 AppID。
  - 严禁使用脏弥散阴影破坏 M3 Tonal 表面层级规范。

## 3. 已完成进度与关键决定
- 完成 `tokens/theme.json`、`styles/m3-base.wxss`、`utils/nav.js`、`utils/m3-canvas.js`、`components/nav-bar/`、`components/custom-tab-bar/`、`assets/icons/` 与接入示例封装。

## 4. 已知问题与外部阻塞
- 暂无。

## 5. 下一步任务单
- [ ] 后续开发新微信小程序时直接按 `README.md` 3 步接入；若沉淀出通用底部抽屉（Bottom Sheet）或分段按钮（Segmented Button），回流抽象至本套件。
