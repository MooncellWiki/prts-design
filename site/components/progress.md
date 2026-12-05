---
title: 进度 Progress
component: progress
---

进度组件用于展示完成度或数量占比，例如干员信赖值、理智恢复、剿灭作战奖励和上传进度。默认形态是 8px 高的直角细条（`--ak-bg-surface-3` 轨道搭配主色填充），可在上方附加名称与数值标签行，也支持环形形态。

## 线形进度、标签行与颜色

通过 `percentage` 设置进度值（范围为 `0`–`100`）。传入 `label` 时，进度条上方会自动生成标签行，左侧显示名称，右侧默认显示 `N%`；如需改写为「200 / 200」等自定义格式，可在默认插槽中传入文字。

通过 `variant` 切换填充色，支持 `accent`（默认主色）、`yellow`（适合信赖或次要强调）、`success` 与 `danger`。

@demo Progress/Line

## 粗细、斜纹、不定进度与分段

- **粗细**：`size` 支持 `sm`、`md`（默认）和 `lg` 三档，高度分别为 4px、8px 与 14px。
- **斜纹**：设置 `stripes` 可在填充条上叠加斜纹装饰。
- **不定进度**：设置 `indeterminate` 时，色块会在轨道中往复滑动，适合无法提前获知确切完成度的场景（此时不会向屏幕阅读器播报具体数值）。
- **分段进度**：设置 `steps` 可将进度条切分为指定数量的独立格子，并按 `percentage` 点亮对应格数（例如 3 格中点亮 2 格，可设置 `steps="3"` 与 `percentage="67"`）。

@demo Progress/States

## 环形进度

设置 `circle` 可切换为直径 56px 的圆环进度（基于 `conic-gradient` 绘制），数值居中显示。圆环是整套系统中极少数采用圆形的组件，专用于「单一百分比」这类自成一体的独立读数。

@demo Progress/Circle

## 可访问性

- 组件输出 `role="progressbar"` 及 `aria-valuemin`、`aria-valuemax`、`aria-valuenow` 属性。不定进度下不输出当前数值；分段模式下还会额外提供 `aria-valuetext`（如「2 / 3」）。
- **无障碍命名**：线形进度传入 `label` 时，会自动用标签行文字作为 `aria-labelledby`；如果不显示标签行，请直接在组件上编写 `aria-label`（会透传到根元素）。环形进度的 `label` 会直接作为 `aria-label` 使用。
- 颜色仅作辅助区分，请务必在标签行或环心中明确写出数值。

## Vue API

<PropsTable of="AkProgress" />

## CSS 实现

纯 HTML 或模板中可直接使用以下三种结构：

- **线形进度**：通过 CSS 私有变量 `--_v`（带百分号，如 `62%`）控制填充宽度；如需标签行，在进度条前放置 `.ak-progress-label`。
- **分段进度**：在 `.ak-progress.ak-progress--segmented` 中放置若干 `<i>`，已点亮的格子添加 `.is-on`。
- **环形进度**：使用 `.ak-ring` 包裹居中的 `<span>`，通过不带单位的 `--_v`（如 `75`）控制比例；可通过 `.ak-ring--yellow` 等修饰类或 `--_c` 修改颜色，通过 `--_size` 调整直径。

```html
<!-- 线形进度 -->
<div class="ak-progress-label"><span>信赖</span><span>62%</span></div>
<div class="ak-progress" style="--_v: 62%" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100"></div>

<!-- 分段进度 -->
<div class="ak-progress ak-progress--segmented" role="progressbar" aria-valuetext="2 / 3">
  <i class="is-on"></i><i class="is-on"></i><i></i>
</div>

<!-- 环形进度 -->
<div class="ak-ring ak-ring--yellow" style="--_v: 75" role="progressbar" aria-label="信赖" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <span>75%</span>
</div>
```

<CssClasses :files="['components/progress.css']" />
