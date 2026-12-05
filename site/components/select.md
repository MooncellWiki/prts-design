---
title: 下拉选择 Select
component: select
---

下拉选择组件基于浏览器原生 `<select>` 定制外观，右侧采用与原生表单下拉框一致的下拉箭头（`--ak-select-arrow`）。展开后的选项列表、键盘导航、移动端的原生滚轮选择器以及屏幕阅读器支持均由浏览器原生提供，样式只负责统一收起时的外框表现。

在 Vue 中通过 `options` 数组传入选项列表，并通过 `v-model` 绑定当前选中项的 `value`（支持字符串与数字）。

## 基本用法

设置 `placeholder` 后，会在下拉列表顶部生成一个不可选的空选项；当尚未选中任何值（`v-model` 为 `null` 或 `undefined`）时展示这段提示文案。

@demo Select/Basic

## 分组与禁用项

在 `options` 中传入 `{ type: "group", label, children }` 结构的对象即可渲染为原生的 `<optgroup>` 分组；给单个选项加上 `disabled: true` 即可禁用该项。

@demo Select/Groups

## 尺寸与校验状态

提供 30px、36px（默认）与 44px 三档高度，与输入框保持同一尺寸刻度。支持禁用态，以及通过 `status="error"`（红色边框并设置 `aria-invalid`）和 `status="success"`（绿色边框）表达校验结果；放入[表单字段 Field](/components/field)中时，会自动跟随字段的 `validation-status`。

@demo Select/States

## 什么时候不适合用 Select

- **选项不超过 5 个且希望一目了然**：请改用[单选 Radio](/components/radio)；如果是选择后立即生效的视图切换，请改用单选按钮组。
- **需要搜索过滤、多选或自定义选项样式**：原生 `<select>` 不支持这些能力，请基于下拉菜单组件（`.ak-dropdown`）定制实现。

## Vue API

<PropsTable of="AkSelect" />

## CSS 实现

纯 HTML 中直接为原生 `<select>` 添加 `.ak-select` 即可。通过 `.ak-select--sm` 与 `.ak-select--lg` 调整高度；禁用与校验状态分别对应 `disabled`、`aria-invalid="true"`（或浏览器原生 `:user-invalid`）以及 `.is-valid`：

```html
<select class="ak-select" aria-label="干员职业">
  <option value="" disabled selected>请选择职业</option>
  <option value="guard">近卫</option>
  <option value="sniper">狙击</option>
</select>
```

<CssClasses :files="['components/form.css']" :blocks="['ak-select']" />
