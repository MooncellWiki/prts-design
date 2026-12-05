---
title: 文字提示 Tooltip
component: tooltip
---

文字提示用于在鼠标悬停或键盘聚焦时浮出一句简短说明，常用于解释游戏术语（「晕眩」「无敌」）、缩写、纯图标按钮名称或技力回复方式。外观采用黑白反转底色（深色主题下白底黑字，浅色主题下黑底白字）、直角边框和 12px 小字。

## 两种实现方式对比

| 特性 | 纯 CSS：`data-ak-tip` | Vue：`AkTooltip` |
|---|---|---|
| **写法** | 给任意元素加 `data-ak-tip="文字"`，气泡由 `::after` 绘制 | `#trigger` 放触发元素，默认插槽放提示内容 |
| **支持内容** | 属性里的纯文本字符串 | 任意内容（加粗、换行、链接等） |
| **弹出方向** | 固定在上方；贴近视口左右边缘时由皮肤脚本水平平移 | 通过 `placement` 指定上 / 下 / 左 / 右及起止对齐，贴边时自动翻转或平移 |
| **触发方式** | 悬停与 `:focus-visible`（不可聚焦元素由皮肤脚本补 `tabindex="0"`） | 默认悬停与聚焦，也可改为仅聚焦、点击或手动控制（`v-model`） |
| **读屏关联** | 皮肤脚本自动补 `aria-describedby` 指向隐藏描述节点（与元素自身名称重复时跳过）；无 JS 时不关联 | 触发元素的 `aria-describedby` 指向 `role="tooltip"`，支持按 `Esc` 收起 |
| **适用场景** | MediaWiki 模板、Lua 输出及无需 JS 的页面（`AkItem` 的 `tip` 也采用此方式） | 小工具中需要富文本、多方向、自动避让或点击触发时 |

两种实现共用同一组设计变量，外观完全一致。如果提示内容是一两句话的较长解释，纯 CSS 版可加 `.ak-tip--wide`（允许折行，最大宽度 280px），Vue 版默认在 280px 处自动折行。

## 纯 CSS 提示（data-ak-tip）

在任意元素上添加 `data-ak-tip` 即可生效；解释游戏术语时常搭配 `.ak-term`（虚线下划线）和 `.ak-tip--wide`：

```html demo
<p>属性表头：<span class="ak-term" data-ak-tip="不包括信赖及潜能加成">精英0 1级</span> · 技力：<span class="ak-tag ak-tag--outline" data-ak-tip="每次攻击回复1点技力">攻击回复</span></p>
<p>技能生效期间，持有效果：<span class="ak-term ak-tip--wide" data-ak-tip="无敌：无法被不同阵营选中（属于无法选择类效果）；受到的伤害与元素值变为 0；无法触发任何单位未绑定选择器的能力">无敌</span>、<span class="ak-term ak-tip--wide" data-ak-tip="晕眩免疫：使自身的晕眩失效，但不会清除相关 Buff">晕眩免疫</span></p>
```

::: tip 给开关、复选框等表单组件加提示
给开关、复选框这类由 `<label>` 包裹原生表单元素的组件添加提示时，请直接将 `data-ak-tip` 写在组件本身上。`AkSwitch`、`AkCheckbox`、`AkRadio`、`AkInputNumber` 与 `AkSearch` 会自动将属性应用到外层容器（原生 `<input>` 无法绘制 `::after` 伪元素），因此悬停名称文字或通过键盘聚焦内部控件（经 `:has(:focus-visible)` 触发）时都能正常显示提示。

**不要为了加提示而在外面多套一层 `<span data-ak-tip>`**：行内 `<span>` 会按文字基线排列控件，在 `align-items: center` 的横排布局里会比旁边未包裹的同类控件高出几像素。
:::

```html demo
<div class="ak-flex ak-wrap ak-gap-6 ak-items-center">
  <label class="ak-switch ak-switch--sm"><input type="checkbox" role="switch" checked>循环</label>
  <label class="ak-switch ak-switch--sm" data-ak-tip="一招的几段接着播：Begin → Loop → End"><input type="checkbox" role="switch">连播</label>
</div>
```

::: details 纯 CSS 提示如何避免移动端横向溢出
- **闲置时收起宽度**：未触发时，纯 CSS 气泡除了设置 `opacity: 0` 外，还会通过 `max-width: 0` 与 `overflow: hidden` 将自身宽度归零。如果仅仅隐藏透明度，贴近页面右侧的长提示仍会占据布局空间，在手机上把页面撑出横向滚动条并触发整页缩放（参见[贡献组件与开发规范 · 命名与编码约定](/guide/contributing#命名与编码约定)）。
- **显示时限制宽度并自动避边**：气泡展开后，包含内边距的最大宽度不超过「视口宽度减 16px」，超出后自动折行。当触发元素贴近视口左缘或右缘时，皮肤脚本会在悬停或聚焦时计算气泡宽度，并通过触发元素上的 `--ak-tip-dx` 变量将其整体平移回视口内，两边各留 8px 边距（动态渲染的小工具提示同样生效）。
- **站外无脚本环境**：在站外独立页面中缺少这段脚本，纯 CSS 提示仅保留最大宽度限制而不会自动平移；贴近视口边缘的触发元素建议改用自带自动避让能力的 `AkTooltip`。
:::

## Vue 基本用法

`AkTooltip` 会自动取 `#trigger` 插槽中的第一个元素或组件作为触发器。如果触发器是 `<span class="ak-term">` 这类原生不可聚焦的元素，组件会自动补上 `tabindex="0"`，确保键盘用户也能查看提示。传入 `trigger="click"` 可改为点击开合，点击外部或按 `Esc` 收起。

@demo Tooltip/Basic

## 方向与自动避让

通过 `placement` 指定首选弹出方向，气泡与触发元素间距为 6px（与纯 CSS 版一致）。支持 `top`（默认）、`bottom`、`left`、`right` 四个居中方向，以及与触发元素左缘或右缘对齐的 `top-start`、`top-end`、`bottom-start`、`bottom-end`。

当首选方向贴近视口边缘空间不足时，组件会**自动避让**（内置实现，不依赖第三方定位库）：

- **自动翻转**：当前侧放不下且对侧空间充足时切换到对侧（上与下互换、左与右互换；左右都放不下时改到上方或下方）。
- **自动平移与限宽**：处于上方或下方时会水平平移回视口内，并在两侧各留 8px 边距；气泡最宽不超过视口宽度减 16px。
- **重算时机**：在打开时以及气泡或窗口尺寸变化时重新计算；滚动页面时不实时重算，避免已打开的提示来回翻转。

下方示例使用 `v-model` 让四个方向的提示保持常显：

@demo Tooltip/Placements

## 弹出卡片 Popover

`AkPopover` 用于展示更丰富的弹出内容：采用卡片底色、顶边 2px 主色条，最大宽度 360px，内部可放置标题（`title` 属性或 `#header` 插槽）、段落、链接或道具图标。

**默认采用点击开合**：因为弹出卡片中常包含可点击元素，悬停弹出不利于键盘用户进入操作；如果只展示只读富文本解释，可设置 `trigger="hover"`。点击卡片外部或按 `Esc` 会收起卡片，若关闭时焦点位于卡片内部，会自动将焦点交还给触发元素。

@demo Tooltip/Popover

## 可访问性

- 提示中只应放置**补充说明**，切勿把完成操作所必需的信息只写在提示里（触屏设备无法触发悬停）。
- 触发元素必须支持键盘聚焦：`AkTooltip` 会自动为原生不可聚焦元素补充 `tabindex="0"`；如果触发器是组件（如 `AkButton`），则假定其自身渲染了可聚焦元素。
- 悬停弹出的提示允许将指针移入气泡内部（移开后延迟 `duration` 毫秒才消失），且可随时按 `Esc` 收起，满足 WCAG 1.4.13 要求。
- 点击打开的 `AkPopover` 按非模态对话框处理：触发元素输出 `aria-haspopup="dialog"`、`aria-expanded` 与 `aria-controls`，卡片输出 `role="dialog"`，并在提供标题时以 `aria-labelledby` 关联标题；悬停打开的 `AkPopover` 则按富文本提示处理，通过 `aria-describedby` 关联。

## Vue API

### AkTooltip

<PropsTable of="AkTooltip" />

### AkPopover

<PropsTable of="AkPopover" />

## CSS 实现

`.ak-term` 为术语提供虚线下划线和悬停淡青底色，可同时搭配 `data-ak-tip` 与 `AkTooltip` 使用。`.ak-tip-anchor` 以及 `.ak-tooltip--*` / `.ak-popover--*` 方向修饰类用于为浮层提供定位锚点，使气泡紧贴触发元素边缘。

::: details 锚点容器 .ak-tip-anchor 的对齐细节
`.ak-tip-anchor` 默认采用 `display: inline-flex` 而非 `inline-block`，使外层尺寸严格等于触发元素大小。这样在包裹开关、复选框或图片等基线位于底部的元素时，不会像 `inline-block` 那样在下方留出文字下沉空间而把元素顶高几像素。当内部触发元素是术语标签（`.ak-term`、`.ak-rt-term` 或 `.ba-term`）时，容器会自动保持 `display: inline-block`，以确保虚线下划线位置不发生偏移。
:::

<CssClasses :files="['components/tooltip.css']" />
