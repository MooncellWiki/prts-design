---
title: 步骤条 Stepper
component: stepper
---

步骤条以横向排列的带序号节点和连线展示当前流程进度，适用于干员精英化、技能专精进度以及多步表单。步骤编号由 CSS 计数器自动生成：已完成节点显示主色序号与主色连线，当前节点显示主色序号并加粗文字，未到达节点呈灰色。组件仅提供横向展示形态，不支持点击跳转。

## 基本用法

在 `AkSteps` 中放入若干 `AkStep`，通过 `current` 指定当前步骤（从 `1` 开始计数）：`current` 之前的步骤自动显示为已完成，当前步骤高亮，之后的步骤显示为未到达。

@demo Stepper/Basic

## 随 current 推进

当 `current` 超过总步数时，所有步骤均呈现为已完成状态。如果需要单独指定某一步的状态，可以在该 `AkStep` 上设置 `status` 属性（优先级高于根据 `current` 推算的结果）。步骤名称既可通过属性传入，也可以写在 `AkStep` 的默认插槽中。

@demo Stepper/Progress

## 可访问性

- 组件输出语义化的 `<ol>` 与 `<li>` 有序列表以表达步骤的先后顺序，可通过 `label` 指定列表的无障碍名称（如「精英化进度」）。`<ol>` 上显式添加了 `role="list"`，以防 Safari 的 VoiceOver 在去掉列表符号（`list-style: none`）后丢失列表语义。
- 当前步骤自动标注 `aria-current="step"`；已完成步骤还会附带一段仅对屏幕阅读器可见的「（已完成）」文案（`.ak-sr-only`），确保不依赖颜色也能感知进度状态。

## Vue API

### AkSteps

<PropsTable of="AkSteps" />

### AkStep

<PropsTable of="AkStep" />

## CSS 实现

纯 HTML 或模板中使用 `<ol class="ak-stepper">` 包裹若干 `<li class="ak-step">`，已完成项添加 `.is-done`，当前项添加 `.is-active` 与 `aria-current="step"`。`.ak-stepper` 会自行清除浏览器默认的有序列表编号、缩进与外边距，即使直接写在 Wiki 正文中也不会受到正文有序列表样式的干扰。

```html demo
<ol class="ak-stepper" role="list" aria-label="精英化进度">
  <li class="ak-step is-done">精英零</li>
  <li class="ak-step is-done">精英一</li>
  <li class="ak-step is-active" aria-current="step">精英二</li>
  <li class="ak-step">满级</li>
</ol>
```

<CssClasses :files="['components/stepper.css']" />
