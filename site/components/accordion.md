---
title: 折叠面板 Accordion
component: accordion
---

基于原生 `<details>` 构建的折叠内容块：标题行左侧带有主色 `+` / `−` 展开图标，展开后标题行自动显示浅底色与底部分隔线，适合常见问题、干员档案或默认收起的长表格。

正文中由编辑手动书写的 `mw-collapsible` 折叠块属于 MediaWiki 内容样式；本组件面向模板、小工具与 Vue 页面。

## 基本用法

使用 `AkCollapse` 容器包裹若干 `AkCollapseItem`，通过 `v-model` 绑定当前展开项的 `name` 数组。标题可传入 `title` 属性或使用 `#header` 插槽自定义，展开后的正文内容写在默认插槽中，常规正文排版样式在内部照常生效。

@demo Accordion/Basic

## 手风琴模式

为 `AkCollapse` 添加 `accordion` 属性后，同一时间只允许展开一项，打开新面板时会自动收起其余面板。

@demo Accordion/Accordion

## 键盘与无障碍

每个面板底层都是原生 `<details>` 与 `<summary>` 元素，按钮语义、展开状态和 `Enter` / `空格` 开合均由浏览器原生提供，无需额外添加 `aria-expanded`。使用浏览器页内查找（`Ctrl+F`）命中收起区域的内容时，浏览器会自动展开该面板，组件的 `v-model` 也会同步更新。

`<summary>` 自动带有指向内容区的 `aria-controls`，并补充了 [WAI-ARIA Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) 推荐的键盘导航支持：

| 按键 | 行为 |
|---|---|
| `Enter` / `空格` | 展开或收起当前面板 |
| `↓` / `↑` | 将焦点移至下一项或上一项的标题（首尾循环） |
| `Home` / `End` | 将焦点移至第一项或最后一项的标题 |

## Vue API

### AkCollapse

<PropsTable of="AkCollapse" />

### AkCollapseItem

<PropsTable of="AkCollapseItem" />

## CSS 实现

在模板或纯 HTML 中，直接输出 `<details class="ak-details">` 结构即可工作，无需任何 JavaScript：

- 使用 `<summary>` 作为折叠标题，展开后的内容包裹在 `.ak-details__body` 中。
- 如需默认展开，直接在 `<details>` 上添加原生 `open` 属性。

```html demo
<details class="ak-details" open>
  <summary>什么是 PRTS Design？</summary>
  <div class="ak-details__body">明日方舟网页设计系统，为 prts.wiki 皮肤设计。</div>
</details>
<details class="ak-details">
  <summary>为什么不用 Codex 默认外观？</summary>
  <div class="ak-details__body">Codex 令牌被桥接到 <code>--ak-*</code>，核心 / 扩展 UI 自动跟随；但视觉语言完全按明日方舟本体重建，而不是套一层配色。</div>
</details>
```

<CssClasses :files="['components/accordion.css']" />
