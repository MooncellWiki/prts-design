---
title: 等级 Level
component: level
---

等级组件用于展示横向排列的等级读数（例如「LV 90」）。左侧的 `LV` 小标与右侧数字保持基线对齐，数字启用了等宽特性（`tabular-nums`），在精英零、精英一、精英二之间从 `50` 切换到 `80` 再到 `90` 时，整体宽度不会发生抖动。

## 纯读数与灰块样式

默认形态为无背景的纯文本读数。传入 `variant="badge"` 后会显示为 24px 高的主题灰块（使用 `--ak-bg-surface-3` 背景与正文前景色），可以和[阶段选择器](/arknights/phase-tabs)、开关以及[信赖](/arknights/trust)在同一条控制行里整齐对齐。

::: tip 为什么灰块不采用黑白反色？
在 PRTS Design 中，高对比度的黑白反色专用于表示「已选中」或「可点击」的交互元素，例如阶段选择器的当前选中项和 `contrast` 按钮。等级灰块属于纯静态读数，如果紧挨着「精二」页签也做成反色样式，很容易让读者误以为它是另一个可点击的选中项。
:::

@demo Level/Variants

## Vue API

<PropsTable of="AkLevel" />

## CSS 实现

纯 HTML 或模板写法中，外层使用 `<span class="ak-level">`（灰块样式追加 `.ak-level--badge`），内部依次放入 `<span class="ak-level__lv">LV</span>` 和 `<span class="ak-level__n">90</span>` 即可。

<CssClasses :files="['arknights/level.css']" />
