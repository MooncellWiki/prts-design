---
title: 组件总览
---

# 组件总览

PRTS Design 的每个组件都提供**纯 CSS 实现**（在 MediaWiki 皮肤或引入样式表后，按约定编写 HTML 结构即可生效），绝大多数同时提供 **Vue 3 组件实现**（适合 prts-widgets 等交互较多的小工具）。

卡片下方标注了两种实现当前的[状态](/guide/#组件实现状态)。点击任意组件可查看交互示例、Vue API 和完整的 HTML/CSS 结构。

<ComponentGrid />

::: info 暂未纳入的组件类型
以下常见后台类组件在 Wiki 场景中优先级较低，目前暂未提供，后续如有需要可按同一套设计变量补充：OTP 验证码输入、日期选择器、富文本编辑器、评分、文件上传（MediaWiki 已内置 `Special:Upload`）、Cookie 授权条、看板及价格表。
:::
