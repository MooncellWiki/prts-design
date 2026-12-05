---
layout: home
title: PRTS Design · 明日方舟网页设计系统
hero:
  name: PRTS Design
  text: 明日方舟网页设计系统
  tagline: 为 prts.wiki 打造的统一视觉与组件体系。从设计变量、纯 CSS 样式到 Vue 3 组件，让 Wiki 模板、小工具与站外网页保持一致体验。
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/
    - theme: alt
      text: 浏览组件
      link: /components/
    - theme: alt
      text: 查看整页样例
      link: /patterns/
features:
  - title: 框架无关的纯 CSS 组件
    details: 只需按约定输出 HTML 结构和 .ak-* 类名，即可获得完整外观与明暗主题支持。直接适用于 MediaWiki 模板、Lua 模块或静态页面。
    link: /guide/html
  - title: 开箱即用的 Vue 3 组件
    details: 提供 @mooncellwiki/prts-design-vue 组件包，内置交互状态、键盘导航与无障碍属性，适合开发 prts-widgets 等复杂小工具。
    link: /guide/vue
  - title: 30+ 方舟专属业务组件
    details: 涵盖稀有度、职业分支、干员卡片、技能数值表、攻击范围、模组、游戏内富文本等常用模块，与 prts.wiki 现网数据结构对齐。
    link: /components/#arknights
  - title: 终端与档案双主题
    details: 原生支持深色（终端）与浅色（档案）两套同等地位的主题，支持跟随系统、局部指定主题以及活动皮肤定制。
    link: /foundations/color
---

## 按你的使用场景开始

| 你想做什么 | 推荐从这里看起 |
|---|---|
| 在 **纯 HTML / 静态网页** 中使用方舟风格组件 | [在纯 HTML 中使用](/guide/html) |
| 在 **Vue 3 项目** 或 **prts-widgets 小工具** 中使用组件 | [在 Vue / 小工具中使用](/guide/vue) |
| 在 **prts.wiki 模板或 Lua 模块** 中输出设计系统组件 | [在 Wiki 模板中使用](/guide/templates) |
| 了解 **配色、字体、图标与视觉规范** | [设计理念](/foundations/principles) · [色彩](/foundations/color) |
| 部署、定制或维护 **MediaWiki Arknights 皮肤** | [皮肤接入总览](/guide/mediawiki) · [皮肤骨架](/chrome/) |
| 浏览真实页面的**完整排版效果** | [整页样例](/patterns/) |
