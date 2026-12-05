---
title: 分页 Pagination
component: pagination
---

分页组件用于在多页列表间切换（呈现为 `‹ 1 2 3 4 5 … 24 ›`）：首页与尾页始终常驻，当前页居中显示，超出显示数量上限的页码会自动折叠为省略号。当前页采用主色实底高亮，到达首页或尾页时，无法继续翻页的 `‹` / `›` 箭头会自动淡出。页码统一使用等宽数字，翻页时整体宽度不会抖动。

## 基本用法

通过 `v-model` 绑定当前页码（从 `1` 开始计数），并通过 `page-count` 指定总页数。

@demo Pagination/Basic

## 按条数计算、页码格数与禁用

除了直接传入总页数，也可以提供总条数 `item-count` 与每页条数 `page-size`，由组件自动计算总页数。

`page-slot` 用于限制最多显示的页码格数（包含首尾页与省略号，最小值为 `5`，默认 `7`）。每格宽度约 50px，默认 7 格总宽约 450px；在移动端等窄屏布局中，建议调小至 `5` 以避免溢出。省略号仅作视觉提示，不可点击。

@demo Pagination/Options

## 链接形态

默认情况下，分页项渲染为 `<button>`，点击后仅在页内更新 `v-model`。如果传入 `page-href`（接收页码并返回对应 URL 的函数），每一项就会渲染为原生 `<a href>` 链接并按常规方式跳转——适合 MediaWiki 列表页（如 `?offset=` 参数）或需要直接打开、分享的页面地址。

@demo Pagination/Links

## 可访问性

- 组件外层使用 `<nav aria-label="分页">` 作为导航地标；同一页面存在多组分页时，可通过 `label` 区分各自的名称。
- 当前页自动标注 `aria-current="page"`；数字页码的屏幕阅读器名称为「第 N 页」，左右箭头分别为「上一页」和「下一页」。
- 位于首页或尾页时，按钮形态的箭头会设置 `disabled`，链接形态的箭头则会移除 `href` 并添加 `aria-disabled="true"`。

## Vue API

<PropsTable of="AkPagination" />

## CSS 实现

在模板或纯 HTML 中，可直接按链接形态编写导航结构：当前页添加 `.is-active`，不可用的翻页箭头添加 `.is-disabled`，省略号使用 `.ak-pagination__ellipsis`，非链接形态的普通页码格使用 `.ak-pagination__item`。

```html demo
<nav class="ak-pagination" aria-label="分页">
  <a class="is-disabled" aria-disabled="true" aria-label="上一页">‹</a>
  <a href="#" class="is-active" aria-current="page">1</a>
  <a href="#">2</a>
  <a href="#">3</a>
  <span class="ak-pagination__ellipsis">…</span>
  <a href="#">24</a>
  <a href="#" aria-label="下一页">›</a>
</nav>
```

<CssClasses :files="['components/pagination.css']" />
