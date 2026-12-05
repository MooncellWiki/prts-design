---
title: 按钮 Button · 可访问性
component: button
---

## 语义

- 触发交互动作请使用 `<button type="button">`，页面跳转请使用 `<a href>`。为 `AkButton` 传入 `href` 时会自动渲染为 `<a>`。
- 按钮默认 `type` 为 `button`，防止在表单内意外触发表单提交；用于提交表单的按钮请显式声明 `type="submit"`。

## 可访问名称

- 带有文字的按钮直接使用文字作为可访问名称。
- **纯图标按钮必须提供名称**：使用 `AkButton` 只传 `icon` 而无文字时，`label` 为必填项（开发环境下漏写会在控制台发出警告），组件会同时输出 `aria-label` 与 `title`。在纯 HTML 中，请手动添加属性：`<button type="button" class="ak-btn ak-btn--icon" aria-label="搜索">`。
- 按钮内的装饰性图标应标记 `aria-hidden="true"`（`AkIcon` 在未传 `label` 时会自动添加）。

## 状态属性

| 状态 | 语义输出 |
|---|---|
| 禁用 | 原生按钮使用 `<button disabled>`；链接形态由于 `<a>` 没有 `disabled` 属性，会移除 `href` 并设置 `aria-disabled="true"` |
| 加载中 | 设置 `aria-busy="true"`，并通过 `pointer-events: none` 阻止重复点击 |
| 按钮组 | 容器带有 `role="group"`；当一组按钮构成有意义的操作集合时，通过 `AkButtonGroup` 的 `label` 添加 `aria-label` |

## 键盘与焦点

- 依托原生 `<button>`，支持按 `Tab` 聚焦、按 `Enter` 或 `Space` 触发。
- 键盘聚焦时显示 `2px solid var(--ak-focus)`、外偏 2px 的焦点环，在浅色与深色主题下均有充足对比度；编写自定义样式时请勿移除 `outline`。

## 对比度与触控尺寸

- 按钮与大号 UI 文字的对比度要求 ≥ 3:1（详见[无障碍规范 · 色彩对比度](/foundations/accessibility#色彩对比度)），所有按钮变体在两套主题下均已达标。
- 常规触控目标高度建议 ≥ 36px（即默认尺寸）；`xs` 和 `sm` 仅适合空间紧凑的桌面数据表格。
