---
title: 面板 Panel
component: panel
---

面板用于在页面中划出一块带有独立标题栏的内容区域，视觉风格源自游戏内的公告面板（announce panel）：标题栏使用表面 2 底色搭配左侧 4px 主色条，标题后可选配大写英文副标，正文区域带有 16px 内边距。首页的「今日信息」「新增关卡」「新增家具」均基于面板构建。

它与[卡片 Card](/components/card)的适用场景不同：卡片用于承载一组并列条目中的单件内容，而面板用于组织一整块独立区域——同一主题或同一时段的相关信息应放进同一张面板，而不必拆成多个零散的框。

## 基础用法与标题栏附加内容

通过 `#header-extra` 插槽可以在标题栏右侧放置日期标签、操作按钮等辅助元素。当面板本身构成页面大纲中的一节时，请传入 `title-tag="h3"` 等真实标题标签，以保持语义层级完整。

@demo Panel/Basic

## 反色标题与可折叠

- **反色标题栏**：设置 `inverse` 会使标题栏黑白反转（浅色主题下黑底白字，深色主题下白底黑字），适合公告等需要重点突出的区块。
- **英文副标**：设置 `en` 可在标题后附加灰色大写英文装饰字。建议仅用于单独出现的重点面板，成排并列的面板只需写中文标题即可（参见[字体与排版 · 双语标题与拉丁装饰字](/foundations/typography#双语标题与拉丁装饰字)）。
- **可折叠面板**：设置 `collapsible` 后，点击标题栏即可收起或展开内容，右侧会显示开合记号（收起为 `＋`，展开为 `−`）。展开状态通过 `v-model` 控制（默认展开），外部状态也能随时同步切换；标题栏内的链接或按钮会正常响应自身点击，不会误触折叠。

@demo Panel/Collapsible

## 键盘操作

开启可折叠后，标题文本会作为 `role="button"` 嵌套在标题标签**内部**，这样既不破坏 `h3` 等标题的大纲语义，也符合 [WAI-ARIA Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) 规范，同时自动维护 `aria-expanded` 与指向正文区的 `aria-controls`。

| 键 | 行为 |
|---|---|
| `Tab` | 聚焦到面板标题 |
| `Enter` / `Space` | 收起或展开面板内容 |

## Vue API

<PropsTable of="AkPanel" />

## CSS 实现

纯 HTML 或模板输出时，按标题栏（`.ak-panel__head`）加正文区（`.ak-panel__body`）的两段式结构编写即可；需要反色标题栏时加 `.ak-panel__head--inverse`，需要可折叠时在外层加 `.ak-panel--collapsible`，默认收起时再补上 `.is-collapsed`：

```html
<section class="ak-panel ak-panel--collapsible">
  <div class="ak-panel__head ak-panel__head--inverse">
    <h3 class="ak-panel__title">最新公告<span class="ak-en">ANNOUNCEMENT</span></h3>
  </div>
  <div class="ak-panel__body">
    <p>面板正文内容。</p>
  </div>
</section>
```

::: details 皮肤脚本与 Vue 组件的共存机制
CSS 样式本身只负责外观展示。在模板输出的纯 HTML 面板中，皮肤脚本会在 `document` 级别代理点击事件，点击 `.ak-panel--collapsible > .ak-panel__head` 时自动切换 `.is-collapsed` 类名。`AkPanel` 与这段脚本天然兼容：点击事件派发结束后，组件会更新 `v-model` 并将 DOM 类名同步回当前状态，不会发生冲突。
:::

<CssClasses :files="['components/panel.css']" />
