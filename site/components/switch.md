---
title: 开关 Switch
component: switch
---

开关采用 40 × 22px 的直角轨道设计：开启时轨道变为游戏内 `toggle_on` 蓝色（`#0075A9`），白色方形滑块滑至右侧。适合**操作后立即生效**的二元设置（例如「显示潜能加成」「信赖满」）；如果是需要提交表单后才生效的选项，请改用[复选框 Checkbox](/components/checkbox)。

## 基本用法

通过 `v-model` 绑定布尔值，默认插槽用于放置开关名称。传入 `size="sm"` 会切换为 32 × 18px 的紧凑尺寸，适合放在标题栏右侧或表格表头等紧凑区域。禁用状态下，轨道变为半透明且文字切换为禁用色。

@demo Switch/Basic

## 状态文字

`#checked` 与 `#unchecked` 插槽用于在开关名称后展示随状态变化的提示文案。请注意：**开关名称本身不应随状态改变**（它是屏幕阅读器识别控件的无障碍名称），而状态文字仅用于视觉辅助（带有 `aria-hidden="true"`），因为屏幕阅读器已经会自动播报「开 / 关」。如果界面中省略了名称文字，请传入 `label` 属性，或将其放入[表单字段 Field](/components/field)中。

@demo Switch/StateText

## 可访问性

- 底层使用 `<label>` 包裹原生 `<input type="checkbox" role="switch">`，支持按 `Space` 键切换，屏幕阅读器会播报「名称，开关，开 / 关」。
- 仅在键盘聚焦时于轨道外圈显示淡青色焦点环。

## Vue API

<PropsTable of="AkSwitch" />

## CSS 实现

纯 HTML 中使用 `<label class="ak-switch">` 包裹 `<input type="checkbox" role="switch">` 即可，紧凑尺寸添加 `.ak-switch--sm`：

```html
<label class="ak-switch"><input type="checkbox" role="switch" checked>显示潜能加成</label>
<label class="ak-switch ak-switch--sm"><input type="checkbox" role="switch"><span>演示：特别开放周</span></label>
```

轨道与滑块的尺寸由 CSS 私有变量 `--_w` 与 `--_h` 统一控制，`.ak-switch--sm` 即通过覆盖这两个变量实现缩放。

<CssClasses :files="['components/form.css']" :blocks="['ak-switch']" />
