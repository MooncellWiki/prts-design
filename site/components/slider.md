---
title: 滑杆 Slider
component: slider
---

滑杆基于浏览器原生 `<input type="range">` 定制外观，由 4px 高轨道与 16px 方形滑块（主色填充配表面色描边）组成。适合用于调整等级、信赖这类需要在区间内连续拖动并即时查看效果的数值；如果需要精确输入具体数字，请使用[数字输入 InputNumber](/components/input-number)，两者也常常并排组合使用。

## 基本用法、步长与禁用

通过 `v-model` 绑定当前数值，`min`、`max` 与 `step` 的行为与原生范围输入一致。滑杆本身不直接展示数字，通常在旁边搭配 `.ak-num` 显示当前值；通过 `format-value` 可以自定义屏幕阅读器朗读的数值文本（输出到 `aria-valuetext`，如「100%」）。禁用状态下整体变为半透明。

@demo Slider/Basic

## 可访问性

- 键盘操作与屏幕阅读器播报全部沿用浏览器原生能力：`←`、`→`、`↑`、`↓` 调整一步，`PageUp` / `PageDown` 大步调整，`Home` / `End` 直接跳至两端。键盘聚焦时滑块周围会显示 2px 青色焦点描边。
- 如果旁边的说明文字（如「等级」）不是与滑杆关联的 `<label>`，请通过 `label` 属性补写无障碍名称，或将滑杆放进[表单字段 Field](/components/field)中。

::: info 暂不提供内置刻度与悬浮气泡
当前实现不包含刻度线和拖动时的数值气泡；如果页面需要展示刻度，可以在滑杆下方另排一行说明文字。
:::

## Vue API

<PropsTable of="AkSlider" />

## CSS 实现

纯 HTML 中直接为原生 `<input type="range">` 添加 `.ak-slider` 类即可：

```html
<input class="ak-slider" type="range" min="1" max="90" value="90" aria-label="等级">
```

<CssClasses :files="['components/form.css']" :blocks="['ak-slider']" />
