---
title: 筛选芯片 Chip
component: chip
---

可点击切换的开关型筛选按钮，常用于干员一览的条件筛选栏或干员页语音记录的语种切换。与[标签](/components/tag)的分工明确：标签是只读的分类或状态展示，筛选芯片则是可供交互的筛选条件。

组件渲染为 `<button type="button" aria-pressed>`，通过 `v-model` 绑定选中状态，点击即可切换。选中时切换为主色实底并在左上角显示三角角标（与标签页、卡片选中态保持一致），切换前后不会改变按钮的行内宽度。

## 多选筛选

每枚芯片独立维护一个布尔状态。建议将同一维度的筛选芯片放入带有 `role="group"` 与 `aria-label`（如「职业」「稀有度」）的容器中，让屏幕阅读器能够准确播报分组上下文与切换状态。

@demo Chip/Filter

## 单选切换

如果一组芯片中同一时间只能选中一项（例如干员页语音记录的语种切换），可以统一绑定 `:model-value="lang === key"` 与 `@update:model-value="lang = key"`，这样再次点击当前选中项时不会取消选中。

@demo Chip/Single

## 无障碍

- 底层使用原生 `<button type="button">`，支持按 `Tab` 聚焦、按 `Enter` 或 `Space` 切换状态。
- 遵循 [WAI-ARIA Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/) 的切换按钮规范，使用 `aria-pressed` 表达开关状态，不使用 `aria-selected` 或 `aria-checked`。
- 选中状态不单靠颜色区分，会同步变化实底反色、左上角标与 600 字重三处视觉信号。

## Vue API

<PropsTable of="AkChip" />

## CSS 实现

在模板或纯 HTML 中，直接输出带 `.ak-chip` 的原生按钮即可，样式同时识别 `aria-pressed="true"` 与 `.is-active` 两种激活写法：

```html
<div role="group" aria-label="职业">
  <button type="button" class="ak-chip" aria-pressed="true">近卫</button>
  <button type="button" class="ak-chip" aria-pressed="false">狙击</button>
</div>
```

在 prts.wiki 站点中，皮肤的全局事件委托会自动为模板输出的纯 CSS 芯片切换 `.is-active` 与 `aria-pressed`。如果你使用自定义脚本或框架自行管理选中状态，请在芯片或其外层容器上添加 `data-no-toggle` 以关闭皮肤委托，避免两边重复切换（`AkChip` 已自动附带该属性）。

<CssClasses :files="['components/chip.css']" />
