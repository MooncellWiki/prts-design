---
title: 搜索框 Search
component: search
---

搜索框由左侧放大镜图标、`<input type="search" class="ak-input">` 输入框与右侧快捷键键帽组成，与页眉在无 JS 环境下显示的搜索表单外观一致（有 JS 时页眉会切换为[搜索面板](/chrome/search)的触发入口）。

适合用作页内筛选或数据页的搜索栏：如果是**站点级搜索**，请在外部包裹 `<form role="search">`；如果是页内筛选，直接使用组件即可。

## 快捷键与回车搜索

通过 `shortcut` 可以绑定一个用于快速聚焦的单个按键（常用 `/`）：当输入框为空时，右侧会显示对应的键帽提示，输入文字后键帽自动隐藏。用户在页面其他区域按下该按键即可聚焦到搜索框，但如果当前光标已在其他输入框中打字，则不会抢占焦点；输入框也会同步输出 `aria-keyshortcuts` 属性。

按下回车键会触发 `search` 事件（使用输入法选词时的回车不会误触发）。搜索词通过 `v-model` 双向绑定。

@demo Search/Basic

## 尺寸与表单集成

支持 30px、36px（默认）与 44px 三档高度，与普通输入框保持同一尺寸刻度。当搜索框没有放在带标签的[表单字段 Field](/components/field)中时，默认的无障碍名称为「搜索」，可以通过 `label` 属性自定义。

@demo Search/Sizes

## Vue API

<PropsTable of="AkSearch" />

## CSS 实现

纯 HTML 中使用 `.ak-search` 作为外层容器（站内搜索可用 `<form role="search">`），内部依次放置搜索图标、`.ak-input` 输入框和可选的 `.ak-search__kbd` 键帽：

```html
<form class="ak-search" role="search">
  <svg class="ak-search__icon"><use href="#i-search"/></svg>
  <input class="ak-input" type="search" placeholder="搜索 PRTS…" aria-label="搜索">
  <span class="ak-search__kbd">/</span>
</form>
```

其中 `.ak-search__kbd` 是[键帽 Kbd](/components/kbd) `.ak-kbd` 的绝对定位版本，专门用于贴靠输入框右侧。

<CssClasses :files="['components/form.css']" :blocks="['ak-search']" />
