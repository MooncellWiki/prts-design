---
title: 大标题横幅 Hero
component: hero
---

大标题横幅借鉴了《明日方舟》官方网站的页头视觉风格：整体固定为深黑底白字，在明暗双主题下保持一致观感。左侧自上而下排布青色眉题、大号大写拉丁展示标题、中文副标题、青色短横条与说明文字；右侧是一块竖直的青色色面，并叠加了渐隐的半调网点纹理。

## 基础横幅

@demo Hero/Basic

## 附加操作与简化样式

如需在说明文字下方放置操作按钮或其他辅助内容，直接写入默认插槽即可。如果页面空间有限或不需要过多装饰，可以通过 `:side="false"` 隐藏右侧青色色面，或通过 `:bar="false"` 隐藏标题下方的青色横条。

@demo Hero/Actions

## 与首页轮播的区别

[首页设计稿](/patterns/home)顶部的活动轮播（包含多张幻灯片、左右切换箭头、进度指示条与暂停按钮，且外观随明暗双主题切换）并不是这个组件。该轮播仅在 `MediaWiki:首页` 这一处使用，属于首页定制结构：它的样式使用 `.mp-hero*` 类名写在首页的 TemplateStyles 中，并未纳入公共组件库，也没有对应的 Vue 组件。轮播幻灯片内部用到的[倒计时](/arknights/event)、[标签](/components/tag)和[按钮](/components/button/)则直接复用了设计系统的标准组件。

## Vue API

<PropsTable of="AkHero" />

## CSS 实现

在纯 HTML 或模板中使用时，最外层容器为 `.ak-hero`，内部按需依次放置眉题 `.ak-hero__eyebrow`、大标题 `.ak-hero__title`（中文副标包裹在 `<span class="cn">` 内）、青色横条 `.ak-hero__bar`、说明段落 `.ak-hero__desc` 以及右侧装饰色块 `.ak-hero__side`。

<CssClasses :files="['arknights/hero.css']" />
