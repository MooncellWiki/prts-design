---
title: 面包屑 Breadcrumb
component: breadcrumb
---

用于展示当前页面在站点层级中的位置，例如 `首页 › 干员一览 › 陈`。上级节点渲染为可点击链接（悬停时切换为主色），最后一项作为当前页，采用加粗正文色并带有 `aria-current="page"`。

层级间的斜角分隔符由 CSS 伪元素（`li + li::before`）绘制，不是真实文本字符，也不支持自定义替换。

## 基本用法

在 `AkBreadcrumb` 中按层级依次放入 `AkBreadcrumbItem`。传入 `href` 的节点会渲染为链接；如果没有任何节点显式指定 `current`，组件会**自动将最后一项视为当前页**。

- 如果希望当前页本身也可以点击，同时为其提供 `href`，`aria-current="page"` 会自动添加到链接元素上。
- 如果需要使用路由组件（如 `RouterLink`），直接将路由组件写入默认插槽并省略 `href` 即可。

@demo Breadcrumb/Basic

## 无障碍

- 组件遵循 [WAI-ARIA Breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) 规范，输出 `<nav aria-label="面包屑">` 导航地标和 `<ol>` 有序列表。如果同一页面中存在多条面包屑，请通过 `label` 属性加以区分。
- 斜角分隔符采用 CSS 伪元素实现，屏幕阅读器会自动跳过，不会误读分隔符号。

## Vue API

### AkBreadcrumb

<PropsTable of="AkBreadcrumb" />

### AkBreadcrumbItem

<PropsTable of="AkBreadcrumbItem" />

## CSS 实现

在模板或纯 HTML 中，直接输出语义化的 `<nav>` 与 `<ol class="ak-breadcrumb">` 列表即可。

如果将面包屑放在 Wiki 正文（`.mw-parser-output`）内部，请务必在外层容器添加 `ak-not-prose`，防止正文的列表缩进和项目符号渗入组件（见[正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)；Vue 版本已自动在 `<nav>` 上附带该类）。

```html demo
<nav class="ak-not-prose" aria-label="面包屑">
  <ol class="ak-breadcrumb">
    <li><a href="#">干员</a></li>
    <li><a href="#">近卫</a></li>
    <li><a href="#">剑豪</a></li>
    <li aria-current="page">陈</li>
  </ol>
</nav>
```

<CssClasses :files="['components/breadcrumb.css']" />
