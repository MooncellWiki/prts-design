---
title: 阶段选择器 Phase Tabs
component: phase-tabs
---

用于选择干员的精英化阶段（E0、E1、E2）。组件呈现为一排紧贴排列的方形按钮，当前选中项采用黑白反色高亮（对应游戏内的 `btn_on` 样式）。它适合属性计算器、攻击范围等「同一份数据随精英阶段重新计算」的场景，通过 `v-model` 绑定当前阶段数值（`0`–`2`）。

## 基本用法

阶段图标由调用方通过 `icons` 传入数组，数组下标对应精英阶段（即 `elite_0.png`、`elite_1.png`、`elite_2.png` 等白色线稿原图）。未选中项的图标以半透明显示；选中项变为反色背景时，图标通过 CSS 变量 `--ak-glyph-filter-inverse` 自动反相，在明暗双主题与跟随系统深浅色模式下都能保持清晰可读（详见[装饰 · 白色线稿图标](/foundations/decoration#白色线稿图标)）。

阶段选择器的高度与[等级读数](/arknights/level)和[信赖](/arknights/trust)保持一致，放在同一行时可以自然齐平。

@demo PhaseTabs/Basic

## 限制最高阶段与纯文字模式

通过 `max` 指定干员可达到的最高精英阶段：三星干员设为 `1`，一星和二星干员设为 `0`。组件只会渲染到这一阶，不会把不存在的阶段显示为禁用按钮，以免误导读者以为该干员拥有更高精英阶。当绑定的 `v-model` 值超出 `max` 时，组件会自动按最高阶显示。

如果不传 `icons`，选项只显示文字标签。

@demo PhaseTabs/Max

## 语义与键盘操作

阶段选择器不会切换彼此独立的面板，而是修改一个当前值并触发下游数据重算。因此它遵循 [WAI-ARIA Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) 规范实现：外层容器设置 `role="radiogroup"`（组名由 `label` 指定，默认为「精英阶段」），每一项是带有 `role="radio"` 与 `aria-checked` 属性的 `<button>`。如果需要切换多块独立的内容面板，请改用[标签页](/components/tabs)。

| 键 | 行为 |
|---|---|
| `Tab` | 进入或离开整组，只有当前选中阶段停留在 Tab 焦点顺序中 |
| `→` / `↓` | 切换到下一阶并选中，到末尾时循环回到第一阶 |
| `←` / `↑` | 切换到上一阶并选中，到开头时循环回到最后一阶 |
| `Space` / `Enter` | 选中当前获得焦点的选项 |

## Vue API

<PropsTable of="AkPhaseTabs" />

## CSS 实现

CSS 只负责组件的外观。在不使用 Vue 的 MediaWiki 模板中，外层使用 `.ak-phase-tabs` 包裹一组 `<button>`，为当前选中项加上 `.is-active` 类；点击时的组内单选切换与 `akds:select` 事件可交由皮肤脚本自动接管，详见[模板编写规范](/guide/templates)。

<CssClasses :files="['arknights/phase-tabs.css']" />
