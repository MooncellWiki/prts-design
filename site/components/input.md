---
title: 输入框 Input
component: input
---

用于单行或多行文本输入。通过 `v-model` 绑定输入内容；设置 `type="textarea"` 可切换为多行文本域（`<textarea class="ak-textarea">`，最小高度 90px，仅允许垂直方向拉伸）。

其余原生属性和事件（如 `name`、`autocomplete`、`@focus`、`@blur`、`@keydown` 等）均会直接透传到底层的原生 `<input>` 或 `<textarea>` 元素。数值步进请使用[数字输入](/components/input-number)，带搜索图标与快捷键提示的搜索输入请使用[搜索框](/components/search)。

## 单行与多行

当输入框没有放在[表单字段](/components/field)中、旁边也没有对应的 `<label>` 时，请传入 `label` 属性作为无障碍名称（`aria-label`）。占位符（`placeholder`）仅用于提示输入格式，不要用来替代标签或承载必填说明。

@demo Input/Basic

## 尺寸

提供三档高度，与按钮保持完全一致的刻度，方便在同一行内混排对齐：

- **`sm`（30px）**：适合表格内或紧凑工具栏。
- **默认（36px）**：常规表单标准高度。
- **`lg`（44px）**：适合独立的大号输入区域。

@demo Input/Sizes

## 状态

- **禁用（`disabled`）**：切换为 `--ak-bg-surface-3` 背景与禁用文字色，禁止交互。
- **只读（`readonly`）**：切换为凹陷底色（`--ak-bg-inset`），内容仍可选中和复制。计算器中「仅展示结果、不允许编辑」的输出框请使用 `readonly`，不要用 `disabled`。
- **校验状态**：`status="error"` 显示红色边框并附带 `aria-invalid`，`status="success"` 显示绿色边框；放入 `AkField` 中时会自动继承字段的 `validation-status`。
- **焦点表现**：输入框没有悬停变色，无论通过鼠标点击还是键盘切入焦点，都会亮起青色边框与 3px 淡青外圈。

@demo Input/States

## 前后缀与输入组

- 通过 `#prefix` 与 `#suffix` 插槽，可以在输入框前后紧贴展示灰底附属块（`.ak-input-group__addon`），适合放置路径前缀或数值单位。
- 需要将输入框与按钮无缝拼成一条时，在外层包裹 `AkInputGroup`：相邻控件的边框自动重叠、衔接处保持直角，在组上设置 `size` 会同步生效于组内的输入框与按钮。

@demo Input/Group

## Vue API

### AkInput

<PropsTable of="AkInput" />

### AkInputGroup

<PropsTable of="AkInputGroup" />

## CSS 实现

在模板或纯 HTML 中，单行输入框使用 `<input class="ak-input">`，多行文本域使用 `<textarea class="ak-textarea">`：

- **尺寸修饰**：为 `.ak-input` 添加 `.ak-input--sm`（30px）或 `.ak-input--lg`（44px）。
- **状态控制**：直接支持原生 `readonly`、`disabled` 与 `:user-invalid`；错误状态可添加 `.is-invalid` 或 `aria-invalid="true"`，通过状态可添加 `.is-valid`。
- **组合拼接**：用 `.ak-input-group` 包裹前后缀 `.ak-input-group__addon`、输入框 `.ak-input` 和按钮 `.ak-btn` 即可无缝相连。

```html
<div class="ak-input-group">
  <span class="ak-input-group__addon">https://</span>
  <input class="ak-input" type="text" placeholder="prts.wiki">
  <button type="button" class="ak-btn ak-btn--primary">前往</button>
</div>
```

<CssClasses :files="['components/form.css']" :blocks="['ak-input', 'ak-textarea', 'ak-input-group']" />
