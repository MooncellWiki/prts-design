---
title: 技能等级选择 SkillLevels
component: skill-levels
---

用于选择技能等级（1–7 级与专精 Ⅰ–Ⅲ）的单选控制条。**这个组件只适合确实需要选定「当前等级」的交互场景**，例如高亮[技能全等级表](/arknights/skill-sheet)中的某一行、钉住[技能参数矩阵](/arknights/skill-matrix)中的某一列，或在属性计算器里指定技能等级。

在干员页正文中，应延续现网做法，用一张完整的表格列出全部等级的数据，不要用等级选择器来回切换并隐藏其他等级。

## 等级 1–7 与专精

`v-model` 绑定当前技能等级 `1`–`10`，其中 `8`–`10` 分别代表专精 Ⅰ 至专精 Ⅲ。专精格通过 `mastery-icons` 传入游戏小图标地址（`specialized_tiny_1.png` 至 `specialized_tiny_3.png`），选中时切换为蓝色背景；如果未传入图标，组件会自动回退为文字 `M1`–`M3`。三星及以下干员没有技能专精，可设置 `max="7"` 只显示 1–7 级。

@demo SkillLevels/Basic

## 联动全等级表

将选择器的 `v-model` 与[技能全等级表](/arknights/skill-sheet)的 `highlight` 属性绑定到同一个变量后，选中的等级会在表格中同步高亮（对应 `tr.is-hl`）。与参数矩阵的联动用法见[技能参数矩阵 · 配等级选择器](/arknights/skill-matrix#配等级选择器)。

@demo SkillLevels/Linked

## 键盘与可访问性

组件遵循 [WAI-ARIA Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) 规范：外层容器设置 `role="radiogroup"`（组名由 `label` 指定，默认为「技能等级」），每个等级按钮带有 `role="radio"` 与 `aria-checked`。专精格的可访问名称来自图标的 `alt` 文本（如「专精1」）。

| 键 | 行为 |
|---|---|
| `Tab` | 进入或离开整组，只有当前选中的那一格停留在 Tab 焦点顺序中 |
| `→` / `↓`、`←` / `↑` | 切换到下一级或上一级并立即选中，首尾循环 |
| `Home` / `End` | 直接跳至 1 级或最高一级 |

## Vue API

<PropsTable of="AkSkillLevels" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，外层容器使用 `.ak-skill-levels` 包裹一组 `<button>`：专精格添加 `.is-mastery`，当前选中格添加 `.is-active`，不可选项直接添加原生 `disabled` 属性（呈现半透明且不可点击）。点击时的组内单选切换与 `akds:select` 事件可由皮肤脚本自动接管，详见[模板编写规范](/guide/templates)。

::: details 焦点环细节
组件按钮使用 `all: unset` 清除了浏览器默认样式。由于各等级按钮紧贴排列，外扩焦点环会被相邻按钮遮挡，因此焦点样式由 `.ak-skill-levels > button:focus-visible` 以内缩 2px 的方式重新绘制。
:::

<CssClasses :files="['arknights/skill-levels.css']" />
