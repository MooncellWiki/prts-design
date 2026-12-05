---
title: 复选框 Checkbox
component: checkbox
---

18px 直角勾选框，选中后呈现为主色实底配高对比度勾选符号。勾选框本身的视觉外观与[原生表单元素样式](/content/forms)完全统一——页面中直接书写的原生 `<input type="checkbox">` 与本组件外观一致，`.ak-check` 负责勾选框与标签文字的对齐排布，并让点击文字同样能触发切换。

## 基本用法

单独使用时，通过 `v-model` 绑定布尔值。禁用状态下勾选框变灰、文字切换为禁用色；设置 `size="sm"` 可缩小为 16px，适合放进表头作为紧凑开关（如天赋表中的「潜能」勾选项）。

@demo Checkbox/Basic

## 复选组

使用 `AkCheckboxGroup` 管理一组多选项：组上通过 `v-model` 绑定已选中的 `value` 数组，每个子项 `AkCheckbox` 各自指定对应的 `value`。

设置 `max` 后，当选中数量达到上限时，其余未勾选项会自动变为禁用状态（例如公开招募一次刷新 5 个标签、最多选择 3 个）。复选组默认带有 `role="group"`，放入[表单字段](/components/field)时会自动关联字段标签作为组名。

@demo Checkbox/Group

## 半选状态

当「全选」复选框下只有部分子项被选中时，传入 `indeterminate` 可显示半选横线，屏幕阅读器会朗读为「部分选中」。

`indeterminate` 仅控制视觉与语义状态，点击后仍会照常触发 `v-model` 更新，后续转为全选还是全不选由业务代码决定。

@demo Checkbox/Indeterminate

## 无障碍

- 底层将原生 `<input type="checkbox">` 包裹在 `<label>` 中，天然支持按 `Space` 切换和点击文字勾选，屏幕阅读器会完整朗读「文字，复选框，已勾选」。
- 不带可见文字的复选框（例如表头里仅放图标或空白列的勾选框）必须传入 `label` 属性，否则屏幕阅读器只会朗读「复选框」；开发环境下漏写会在控制台输出警告。
- 焦点样式仅在键盘导航时显示（`:focus-visible`），呈现为青色边框与淡青外圈。

## Vue API

### AkCheckbox

<PropsTable of="AkCheckbox" />

### AkCheckboxGroup

<PropsTable of="AkCheckboxGroup" />

## CSS 实现

在模板或纯 HTML 中，用 `<label class="ak-check">` 包裹原生 `<input type="checkbox">` 与选项文字；需要小尺寸时叠加 `.ak-check--sm`，禁用时同步为 `<label>` 添加 `.is-disabled` 让文字变灰。成组排布时使用 `.ak-check-group`（竖排可叠加 `.ak-check-group--vertical`），并补充 `role="group"` 和 `aria-label`：

```html
<div class="ak-check-group" role="group" aria-label="获得方式">
  <label class="ak-check"><input type="checkbox" checked>公开招募</label>
  <label class="ak-check is-disabled"><input type="checkbox" disabled>限定寻访</label>
</div>
```

<CssClasses :files="['components/form.css']" :blocks="['ak-check', 'ak-check-group']" />
