---
title: 加载 Spinner
component: spinner
---

加载指示器还原了游戏内的**菱形涟漪**动画：中央常驻一枚空心菱形，外层涟漪环从中心持续向外扩散并逐渐淡出，每 1.2 秒循环一次；在开启系统减弱动效时，涟漪环停止播放，仅保留静止的中央菱形。菱形是 PRTS Design 保留的源石母题之一，详见[设计理念 · 菱形：源石母题](/foundations/principles#菱形-源石母题)。

按钮自身的加载态不使用该组件（36px 按钮高度内放不下涟漪动画），而是采用[按钮 Button](/components/button/)内置的圆弧旋转动画。

## 样式变体与说明文字

默认形态为菱形涟漪；设置 `variant="bars"` 可切换为三根跳动竖条，视觉更轻巧，适合行内或紧凑空间。传入 `color` 可以修改图形颜色（写入 CSS 私有变量 `--_c`，仅对菱形形态生效），传入 `description` 可在图形下方展示加载说明。

@demo Spinner/Variants

## 包裹内容局部刷新

当默认插槽中包含内容时，将 `show` 设为 `true` 会降低底层内容的不透明度并禁用交互，同时在区域正中叠放加载图形与说明文字，并为容器标注 `aria-busy="true"`。

这种形态适合表格、卡片等「旧内容还在页面上、新数据正在请求」的局部刷新场景；如果整块区域初始还没有任何内容，建议使用[骨架屏 Skeleton](/components/skeleton)。

@demo Spinner/Wrap

## 可访问性

- 加载图形自带 `role="status"`，默认无障碍名称为「加载中」（可通过 `label` 自定义）；提供 `description` 时，屏幕阅读器会直接朗读说明文字。
- 包裹内容区域时，外层容器会自动标注 `aria-busy="true"`，提示屏幕阅读器等待刷新完成后再播报内容变化。

## Vue API

<PropsTable of="AkSpinner" />

## CSS 实现

纯 HTML 或模板中可直接放置菱形涟漪（`.ak-spinner`）或三竖条（`.ak-loader`）。菱形尺寸由 `font-size` 控制（默认 `12px`，渲染约 29px 见方），颜色可通过 `--_c` 覆盖：

```html
<!-- 菱形涟漪 -->
<span class="ak-spinner" role="status" aria-label="加载中"></span>

<!-- 三竖条（轻量行内） -->
<span class="ak-loader" role="status" aria-label="加载中"><i></i><i></i><i></i></span>
```

`.ak-spin` 与 `.ak-spin-container` 是供 Vue 组件 `AkSpinner` 承载说明文字与遮罩层的外壳类，纯模板场景通常直接使用上方两种标签即可。

::: details 菱形涟漪的 CSS 绘制细节
中央静止的空心菱形由 `::before` 绘制（边长 `0.75em`、2px 边框、旋转 45°）；外层涟漪环由 `::after` 绘制，通过动画将 `width` 与 `height` 从刚好贴合中央菱形外沿的位置扩大到 `1.65em`（不采用 `transform: scale()`，因此边框线宽始终保持恒定的 2px），同时按独立的 1.2 秒缓动曲线将透明度淡出至 0。
:::

<CssClasses :files="['components/spinner.css']" />
