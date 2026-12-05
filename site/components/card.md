---
title: 卡片 Card
component: card
---

用于承载独立、可并列展示或可整体点击的内容单元。卡片采用直角、1px 边框与表面底色，默认不加投影，仅在悬停交互时微微浮起。

与[面板](/components/panel)的分工很明确：卡片用来展示一组同类条目中的某一件（如活动、章节、技能选项），而面板用于划分页面上有明确标题的区域（如「今日信息」「新增关卡」）。

在 Vue 中，通过 `title`（或 `#header`）、`#header-extra`、`#footer` 和 `#cover` 组织卡片结构，通过 `variant` 和 `accent` 控制外观与强调色条。

## 封面、眉题与页脚

- `cover`（或 `#cover` 插槽）会以 16:9 比例裁切并展示封面图。
- `eyebrow` 会在标题上方显示一行大写灰色 Bender 眉题。眉题故意不使用青色，避免让不可点击的装饰标签看起来像链接。
- `#footer` 渲染为使用次级表面底色（`--ak-bg-surface-2`）的页脚栏，顶部带有一条分隔线。
- 开启 `horizontal` 可切换为横排布局，封面位于左侧占 40% 宽度，正文内容位于右侧。

@demo Card/Cover

## 标题栏与选中态

默认情况下，标题与眉题直接排布在正文区域顶部。开启 `segmented` 后，标题会独立为带底部分隔线的标题栏；只要填写了 `#header-extra`（例如放置标签或操作按钮），卡片也会自动启用分隔标题栏。

设置 `selected` 可进入选中态，在边框内侧叠加 1px 主色描边，并在左上角显示一枚三角角标（源自游戏内的技能选中框）。

@demo Card/Header

## 外观与色条

- **`variant` 外观变体**：默认为表面底色配 1px 边框；`flat` 去掉边框并改用次级表面底色，适合在卡片内部再套一层卡片；`inset` 使用凹陷底色。
- **`accent` 强调色条**：支持 `accent="top"`（顶部 3px 主色条）与 `accent="left"`（左侧 4px 主色条），借助 `border-image` 与 1px 细框直角衔接，不会出现斜接缺角（详见[装饰元素 · 色条与细框](/foundations/decoration#色条与细框)）。

@demo Card/Variants

## 卡片网格与整卡链接

`AkCardGrid` 会根据容器宽度自动排布多列卡片，每列最小宽度 260px，窄屏下自动折成单列。

需要让整张卡片作为跳转链接时，传入 `href` 即可。组件会将其渲染为 `<a>` 并自动附带 `ak-not-prose`，防止 Wiki 正文的链接色、悬停下划线和已访问褪色样式影响卡片排版（详见[正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)）。建议搭配 `hoverable` 提供悬停反馈，并且不要在整卡链接内部再嵌套其他链接。

@demo Card/Grid

## Vue API

### AkCard

<PropsTable of="AkCard" />

### AkCardGrid

卡片网格容器，仅包含默认插槽，在内部放置若干 `AkCard` 即可。

## CSS 实现

在模板或纯 HTML 中，以 `.ak-card` 为容器，按需组合修饰类（`.ak-card--hover`、`.ak-card--selected` 或 `.is-selected`、`.ak-card--flat`、`.ak-card--inset`、`.ak-card--accent-top` / `--accent-left`、`.ak-card--horizontal`）：

- **无分隔标题**：直接把 `.ak-card__title`（前面可配 `.ak-card__eyebrow`）放在 `.ak-card__body` 顶部。
- **独立标题栏**：将 `.ak-card__title` 放入 `.ak-card__header` 中，自动带有底部分隔线。
- **封面与页脚**：分别使用 `.ak-card__media` 与 `.ak-card__footer`。
- **整卡链接**：将外层写为 `<a class="ak-card ak-card--hover ak-not-prose" href="…">`，确保正文链接样式不渗入。
- **网格排布**：用 `.ak-card-grid` 包裹多张卡片即可自动分列。

```html
<div class="ak-card-grid">
  <article class="ak-card ak-card--accent-top">
    <div class="ak-card__header">
      <h3 class="ak-card__title">技能概览</h3>
    </div>
    <div class="ak-card__body">卡片正文内容</div>
    <div class="ak-card__footer">次要说明</div>
  </article>
</div>
```

<CssClasses :files="['components/card.css']" />
