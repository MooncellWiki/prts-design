---
title: 骨架屏 Skeleton
component: skeleton
---

骨架屏用于在真实内容加载完成前预先占住对应的版式形状，避免内容到达后发生布局跳动。占位底色会在表面 2 与表面 3 之间循环扫光（每轮 1.4 秒）。

## 形状与尺寸

组件通过 `text`、`circle`、`square`、`repeat`、`width` 与 `height` 组合出不同占位形态：

- **默认矩形块**：不指定形状时为 `1em` 高、占满整行的色块；配合 `height` 可用作图片或卡片封面的占位（例如 `height="120"` 对应 CSS 的 `.ak-skeleton--rect`）。
- **文字行**：设置 `text` 渲染为模拟正文的细条（高 `0.9em`、上下间距 `0.35em`，连续多行时最后一行自动缩为 60% 宽）；配合 `repeat` 可快速生成一段多行文本占位。
- **圆形与方形**：设置 `circle` 或 `square` 时宽高自动相等，边长由 `width` 指定，适合头像或道具图标占位。
- `width` 与 `height` 传入数字时默认按 `px` 计算，传入字符串（如 `"60%"`）时原样应用。

@demo Skeleton/Shapes

## 组合为列表占位

建议按照真实内容的版式拼接骨架元素，例如左侧放置一个方形头像位，右侧配一行短标题与一行长副信息。正在加载的外层容器应标注 `aria-busy="true"`。

@demo Skeleton/Layout

## 可访问性

骨架占位块默认对屏幕阅读器隐藏（`aria-hidden="true"`），因为它仅用于视觉排版，本身不传递实际信息。「正在加载」的状态提示应由外层容器的 `aria-busy="true"` 或[加载 Spinner](/components/spinner)（自带 `role="status"`）负责传达。

## Vue API

<PropsTable of="AkSkeleton" />

## CSS 实现

纯 HTML 中使用 `.ak-skeleton` 配合形状修饰类（`.ak-skeleton--text`、`.ak-skeleton--rect`、`.ak-skeleton--square`、`.ak-skeleton--circle`）即可，不同宽高可直接通过内联 `style` 指定：

```html
<div aria-busy="true">
  <span class="ak-skeleton ak-skeleton--square" style="width: 48px" aria-hidden="true"></span>
  <span class="ak-skeleton ak-skeleton--text" style="width: 40%" aria-hidden="true"></span>
  <span class="ak-skeleton ak-skeleton--text" aria-hidden="true"></span>
</div>
```

<CssClasses :files="['components/skeleton.css']" />
