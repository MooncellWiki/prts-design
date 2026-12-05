---
title: 计数徽标 Badge
component: badge
---

用于展示未读计数或消息提醒红点。组件**默认使用黄色**（次强调提示色）而非红色，因为在整套设计系统中，红色仅保留给危险操作以及 NEW / BREAKING 级别的重要告警；常规未读通知不属于高危信息，只有 Echo 提醒中的权限变更、回退告警等才适合使用 `danger`。

如需「NEW」文字角标，请使用[标签](/components/tag)的 `variant="new"`，而非计数徽标。

徽标数字固定采用 12px 粗体正文字体并开启等宽数字（`tabular-nums`），不使用 Bender 字体——在 11–12px 极小字号下 Bender 笔画偏细，深色文字置于黄底上不易辨认（详见 [Bender 字体的使用边界](/foundations/typography#bender-字体的使用边界)）。徽标高度为 18px，一位数时呈正圆形，两位及以上自动拉宽为胶囊形。

## 颜色、封顶与圆点

- 通过 `value` 传入数字或短文本，搭配 `max` 设定上限（超出时显示如「99+」）。
- 设置 `dot` 可改为只显示一枚纯色圆点。
- 当 `value` 为 `0` 时徽标默认隐藏，需要保留显示时传入 `show-zero`。

@demo Badge/Variants

## 附着在元素上

在默认插槽中放入图标按钮、头像等元素时，徽标会自动通过外层定位容器 `.ak-badge-wrap` 居中附着在目标元素的右上角。当 `show` 为 `false` 或计数归零隐藏时，页面仅保留被包裹的元素本身。

页眉通知铃铛上的徽标由皮肤骨架自行定位，不依赖本组件的包裹容器。

@demo Badge/Wrap

## 无障碍

单独朗读一个数字「3」无法让屏幕阅读器用户理解其含义。传入 `label`（例如「3 条未读通知」）后，视觉上的数字会对辅助技术隐藏，改为通过 `.ak-sr-only` 朗读完整说明。

**圆点徽标必须提供 `label`**，否则屏幕阅读器完全无法感知提醒存在。徽标本身不可聚焦，如需点击交互，请将其附着在可交互的按钮或链接上。

## Vue API

<PropsTable of="AkBadge" />

## CSS 实现

纯 HTML 或模板中可直接独立展示行内徽标，也可以用 `.ak-badge-wrap` 将徽标定位到目标元素右上角：

```html
<!-- 行内计数 -->
<span class="ak-badge">12</span>

<!-- 附着在图标按钮右上角 -->
<span class="ak-badge-wrap">
  <button type="button" class="ak-btn ak-btn--icon" aria-label="通知">…</button>
  <span class="ak-badge ak-badge--danger">3</span>
</span>
```

页眉的 Echo 通知即采用这套样式：普通通知（notices）使用默认黄色 `.ak-badge`，高优告警（alerts）叠加 `.ak-badge--danger`。

::: details 实现细节：正圆与文字垂直居中
徽标高度固定为 18px 并采用 `border-box`，同时将 `min-width` 设为与高度相等，因此单个数字自然形成正圆。由于思源黑体数字的上下伸不对称，视觉上会略微下沉约 0.7px，样式中通过 `padding-bottom: 1px` 做了微调，让数字稳稳居中。
:::

<CssClasses :files="['components/badge.css']" />
