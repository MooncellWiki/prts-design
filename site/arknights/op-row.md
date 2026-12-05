---
title: 干员条目 Op Row
component: op-row
---

干员条目用于在列表或表格单元格中以紧凑的横向布局展示一位干员，包含 36px 方形头像、干员名称和可选的第二行辅助信息。头像默认带有对应星级的稀有度渐变底色（见[稀有度 · 头像底](/arknights/rarity#头像底)）。

传入 `href` 时整条内容会渲染为链接，并在外层自动附带 `ak-not-prose`，避免 Wiki 正文链接样式改变条目的文字颜色（详见[设计理念 · 正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)）。如果需要卡片式的网格排布，请使用[干员卡](/arknights/op-card)。

## 基础条目

通过 `meta` 可以为干员名称下方添加一行小字（如分支、职业或获取方式）。同时传入 `rarity` 并开启 `stars` 后，会在第二行文字前方自动绘制一排按稀有度色阶着色的小星（复用[稀有度](/arknights/rarity)组件的 `variant="tier"` 与 `size="sm"`）。

@demo OpRow/Basic

## 表格嵌入与自定义第二行

如果第二行需要放置[标签](/components/tag)、链接或其他富文本内容，可以使用 `#meta` 插槽替代 `meta` 属性。

@demo OpRow/Table

## Vue API

<PropsTable of="AkOpRow" />

## CSS 实现

纯 HTML 或 Wiki 模板中，外层容器为 `.ak-op-row`（链接形态请同时添加 `ak-not-prose`）。左侧直接复用通用头像组件 `.ak-avatar`（来自 `components/avatar.css`）：条目的样式会将其尺寸设为 36px，并在头像元素上读取 `data-rarity="1–6"` 来渲染稀有度渐变底色（未设置 `data-rarity` 时显示常规灰色背景）。右侧容器内依次放置干员名称 `.ak-op-row__name` 和可选的辅助信息 `.ak-op-row__meta`。

<CssClasses :files="['arknights/op-row.css']" />
