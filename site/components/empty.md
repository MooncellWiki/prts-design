---
title: 空状态 Empty
component: empty
---

用于暂无数据、筛选无结果或页面不存在时的占位提示。组件采用虚线边框与次级表面底色，居中展示一枚 48px 半透明线稿图标、加粗标题、辅助说明以及可选的后续操作按钮。

## 基础用法与操作

- 标题默认显示「暂无数据」，可通过 `icon` 切换图标，或传入 `:icon="false"` 隐藏图标。
- 简短说明可直接传入 `description`；如果说明文案中包含链接或加粗文本，请直接写在默认插槽中。
- 通过 `#extra` 插槽可放置「清除筛选」等操作按钮，帮助用户快速走出空状态。

@demo Empty/Basic

## 状态码

传入 `code` 属性后，会在原本图标的位置展示一个大号 Novecento 状态码（如 `404`、`403`），采用描边色呈现，既醒目又不会压过下方主标题。

@demo Empty/Code

## Vue API

<PropsTable of="AkEmpty" />

## CSS 实现

在模板或纯 HTML 中，用 `.ak-empty` 包裹图标（`.ak-empty__icon`）或大号状态码（`.ak-empty__code`）、标题（`.ak-empty__title`）以及可选的说明和操作按钮即可：

```html
<div class="ak-empty">
  <svg class="ak-empty__icon" aria-hidden="true"><use href="#i-search"/></svg>
  <p class="ak-empty__title">没有找到符合条件的干员</p>
  <p class="ak-fs-sm ak-m-0">尝试放宽筛选条件，或更换搜索关键词。</p>
</div>
```

<CssClasses :files="['components/empty.css']" />
