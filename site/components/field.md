---
title: 表单字段 Field
component: field
---

将标签、输入控件与辅助说明或校验提示组合为一个完整的表单项。设计系统提供的表单组件（`.ak-input`、`.ak-select`、`.ak-check` 等）与 Widget、Gadget 直接输出的原生表单元素采用**完全一致的视觉规范**：36px 标准高度、2px 圆角，以及相同的下拉箭头、勾选框与圆形单选框外观（详见[MediaWiki 内容样式 · 表单控件](/content/forms)）。

常用表单控件导航：[输入框](/components/input) · [数字输入](/components/input-number) · [下拉选择](/components/select) · [复选框](/components/checkbox) · [单选](/components/radio) · [开关](/components/switch) · [滑杆](/components/slider) · [搜索框](/components/search) · [键帽](/components/kbd)。

## 标签、必填与说明

- **`label`**：自动渲染为 `<label for>` 并关联字段内的第一个表单控件，控件所需的 `id` 由字段自动生成，无需手动维护。
- **`required`**：在标签后显示红色 `*` 标记（对屏幕阅读器隐藏，实际的必填语义由控件自身的 `required` 属性承担）。
- **`feedback`**：在控件下方显示辅助说明或错误提示，并通过 `aria-describedby` 与控件建立关联。

@demo Field/Basic

## 校验状态

- 设置 `validation-status="error"` 会为字段添加 `.is-invalid`，控件边框变为红色并附带 `aria-invalid`，下方说明文字同步变为红色。
- 设置 `validation-status="success"` 会为输入框显示绿色边框。
- 浏览器原生的校验状态（`:user-invalid`，如必填项为空或超出 `maxlength`）同样会触发红色边框，且仅在用户编辑交互后才会触发提示，不会在刚进入页面时就满屏报错。

@demo Field/Validation

## 搭配不同控件

对于一组复选框或单选框，因为不存在单个可供 `for` 指向的输入框，组件会自动去掉标签上的 `for`，改为由控件组（`role="group"` 或 `role="radiogroup"`）通过 `aria-labelledby` 关联字段标签。

步进器、开关等固定宽度的控件放入字段后，会保持自身宽度，不会被拉伸填满整行。

@demo Field/Controls

## 无障碍

| 语义关联 | 自动输出的属性 |
|---|---|
| 标签关联单个控件 | `<label for="…-control">` 配合控件 `id`（适用于 `AkInput`、`AkSelect`、`AkInputNumber`、`AkSwitch`、`AkSlider`、`AkSearch` 与单个 `AkCheckbox`） |
| 标签关联控件组 | 控件组设置 `aria-labelledby="…-label"`（适用于 `AkCheckboxGroup`、`AkRadioGroup`），标签不写 `for` |
| 说明或错误关联控件 | 控件设置 `aria-describedby="…-help"` |
| 校验出错 | 控件设置 `aria-invalid="true"`；错误提示应说清修正方式（如「格式应为 1-7 或 CE-6」），避免只写笼统的「格式错误」 |
| 必填项 | 文本类控件设置 `required`，单选组设置 `aria-required`；标签中的 `*` 带有 `aria-hidden` |

如果要在字段内放置自定义的原生表单元素，可通过默认插槽参数获取自动生成的 `id`：`<AkField label="…" v-slot="{ id }"><input :id="id"></AkField>`。

## Vue API

<PropsTable of="AkField" />

## CSS 实现

在模板或 Lua 模块中，使用 `.ak-field` 包裹标签（`.ak-label`）、表单控件与提示文字（`.ak-help`）。校验出错时，在 `.ak-field` 上添加 `.is-invalid`、在控件上设置 `aria-invalid="true"`，并为错误提示添加 `.ak-help--error`：

```html
<div class="ak-field is-invalid">
  <label class="ak-label" for="stage">关卡编号 <span class="req">*</span></label>
  <input class="ak-input" id="stage" aria-describedby="stage-help" aria-invalid="true">
  <div class="ak-help ak-help--error" id="stage-help">格式不正确</div>
</div>
```

复选/单选横向排布容器（`.ak-check-group`）、控件尺寸修饰类与禁用状态样式也均定义在 `components/form.css` 中。

<CssClasses :files="['components/form.css']" :blocks="['ak-field', 'ak-label', 'ak-help']" />
