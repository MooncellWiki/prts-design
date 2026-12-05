---
title: 潜能提升一览 Pot List
component: pot-list
---

用于干员页面「潜能提升」一节，对应现网模板 <code v-pre>{{潜能提升}}</code> 的五格表格。组件依次展示潜能 2 至潜能 6 的提升条目，每格包含潜能图标、等级小标与效果说明，以 1px 网格线分隔，并根据容器宽度自动换行（单格最小宽度 150px）。

## 基本用法

在 `AkPotList` 容器中放入若干 `AkPot` 子项。每个 `AkPot` 通过 `level` 指定潜能等级，自动生成「潜能 N」小标；具体效果写在默认插槽中，可以配合[游戏内富文本](/arknights/rich-text)的 `.ak-rt-vup` 类高亮增益数值。

给 `AkPotList` 传入 `value` 可标记当前已达到的潜能等级（例如与属性计算器联动）。所有等级不超过 `value` 的格子都会自动点亮，显示顶部强调色条与高亮小标（对应 `.is-on` 状态）。如果需要单独控制某一格的点亮或熄灭，可以直接设置该 `AkPot` 的 `active` 属性。

@demo PotList/Basic

## 可访问性

整张潜能表在语义上是一个列表，外层标记 `role="list"`，每格标记 `role="listitem"`。由于文字小标已经明确写出了「潜能 N」，左侧图标作为装饰元素将 `alt` 留空。已点亮的格子除了视觉高亮外，还会附带仅供屏幕阅读器朗读的「（已生效）」提示，避免仅靠颜色传达状态。

## Vue API

### AkPotList

<PropsTable of="AkPotList" />

### AkPot

<PropsTable of="AkPot" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，外层使用 `.ak-pot-list` 作为自适应网格容器，内部每一格使用 `.ak-pot`。每格左侧放入[潜能](/arknights/potential)组件的 `.ak-potential` 图标，右侧放置小标 `.ak-pot__label` 与效果文案；为已生效的条目添加 `.is-on` 类即可点亮顶部色条与小标。

<CssClasses :files="['arknights/pot-list.css']" />
