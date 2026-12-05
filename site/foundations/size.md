# 尺寸、动效与层级

本页汇总间距、圆角、页面布局断点、图标尺寸、动效时长、阴影与 `z-index` 层级变量。

## 间距

以 `4px` 为基本网格步长：

<TokenTable prefix="size.space" sample="space" />

基础间距阶梯（`--ak-space-1` 至 `--ak-space-12`）在桌面和移动端保持一致，避免手机端无意间把按钮内边距和可点击区域缩得过小。

移动端需要收紧的是**页面版面级间距**，由语义变量自动适配（见下方「布局」表中的「手机」列）：
- `--ak-gutter`：页面两侧留白与栏间距（桌面 24px，手机 16px）
- `--ak-header-h`：页眉高度（桌面 56px，手机 52px）
- `--ak-space-section`：大区块之间的纵向间隔（宽屏 32px，手机 24px）

## 形状与圆角

系统严格采用直角设计，**输入框允许 `2px` 微圆角**是常规容器中的唯一例外。需要「粗色条 + 1px 细框」组合时，请使用 `border-image` 直角拼接，避免浏览器在拐角处渲染出小斜边（详见[方舟装饰元素 · 色条与细框](/foundations/decoration#色条与细框)）。

<TokenTable prefix="size.shape" />

## 布局与断点

响应式断点与 MediaWiki Codex 保持一致（`320` / `640` / `1120` / `1680px`），并额外增加 `1400px` 作为右侧目录导轨的收起阈值：

- 宽屏（`≥ 1400px`）：左侧栏与右侧目录导轨等宽（`200px`），正文居中。
- 中屏（`≤ 1400px`）：目录收起为按钮浮层，侧栏宽度缩减至 `176px`。
- 各断点下页面骨架的具体形态见[响应式布局](/chrome/responsive)。

<TokenTable prefix="size.layout" />

## 图标与装饰尺寸

<TokenTable prefix="size.icon" />
<TokenTable prefix="size.decoration" />

## 动效

<TokenTable prefix="motion.duration" />
<TokenTable prefix="motion.easing" />

- **减弱动效适配**：当系统开启 `prefers-reduced-motion: reduce` 时，全局过渡与动画时长会被压缩至 `0.01ms`（详见[无障碍规范 · 尊重系统偏好](/foundations/accessibility#尊重系统偏好)）。
- **加载动画**：通用加载采用游戏风格的菱形涟漪（[加载 Spinner](/components/spinner)）；按钮内部空间有限，加载态退回简洁的 14px 圆弧旋转。

## 阴影

系统默认以 1px 边框与明度区分层级，阴影仅用于下拉菜单、气泡提示、对话框等浮层元素。

<TokenTable prefix="theme.shadow" themed />

## 层级（z-index）

统一使用层级变量，避免组件之间随意堆叠 `9999` 导致遮挡失控。

<TokenTable prefix="layer.z-index" />
