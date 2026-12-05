---
title: 干员卡 Op Card
component: op-card
---

干员卡还原了游戏干员列表中的卡片形态，由方形头像、四个角落的状态角标和底部的干员名称组成。头像背景默认叠加对应星级的渐变底色（见[稀有度 · 头像底](/arknights/rarity#头像底)），让多种星级混排时只需扫一眼底色就能区分，因此名称上方不再重复添加同色横线。

角标排布与现网[微件:干员头像](https://prts.wiki/w/微件:干员头像)保持一致：左上角放职业图标、右下角放星级、左下角放精英阶段、右上角预留给扩展角标。四个角标均紧贴头像边缘且配有半透明深色底衬，确保黄星和白色线稿在头像底部较浅的渐变区域上依然清晰可辨。

鼠标悬停时卡片会上浮 3px 并将边框变为青色。传入 `href` 后整张卡片会渲染为链接，并在最外层自动附加 `ak-not-prose`，防止正文排版规则中的 `a:visited` 等样式意外覆盖卡片文字颜色（详见[设计理念 · 正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)）。

组件不内置游戏素材，所有图片 URL 均由调用方通过 props 传入：`avatar` 为头像，`rarity-icon` 为星级原图，`profession-icon` 为职业图标，`elite-icon` 为精英图标；`profession` 与 `elite` 则分别用于补充对应角标的 `alt` 文本。

## 卡片网格

使用 `AkOpGrid`（纯 CSS 类名为 `.ak-op-grid`）可以将多张干员卡排成响应式网格。网格按容器宽度自动计算列数，每列最小宽度为 112px，网格内的卡片宽度会自动适配列宽。

@demo OpCard/Grid

## 尺寸

单独使用而不放进网格时，卡片提供 `sm`（88px）、默认 `md`（128px）和 `lg`（180px）三档宽度。使用 `sm` 小尺寸时，职业角标建议搭配头像同款小图标 `profession/icon_<职业>.png`（即现网 `图标_职业_*.png`）。首页的「亮点干员」栏目就是一排开启了 `avatar-only` 的 `sm` 卡片。

@demo OpCard/Sizes

## 外观变体与角标

- **左侧稀有度色条（`variant="rail"`）**：在头像渐变底之外额外添加一条稀有度色左边条，并与 1px 细边框直角拼接（见[方舟装饰元素 · 色条与细框](/foundations/decoration#色条与细框)）。
- **CSS 星形兜底**：不传 `rarity-icon` 时，右下角会自动使用[稀有度](/arknights/rarity)组件绘制与原图等大的 CSS 星形；不传 `profession-icon` 或 `elite-icon` 时，对应角标不会渲染。
- **当前项高亮（`current`）**：适合在异格干员一览等场景中标出正在浏览的这位干员，会添加青色描边与 `aria-current="page"`。
- **右上角扩展角标（`#badge`）**：用于在头像右上角叠放额外标识，例如首页凭证兑换的「兑」字标或模组类型小图标。
- **纯头像模式（`avatar-only`）**：隐藏底部的名字栏与 `sub` 副标，同时把干员名称改作头像的 `alt` 和悬停提示 `title`。

@demo OpCard/Variants

## 可访问性

常规模式下，头像图片属于装饰性图像（`alt=""`），三个角标的 `alt`（「六星」「近卫」「精英二」）会与干员名称、副标共同构成整卡链接的可访问名称。

开启 `avatar-only` 后，由于不再显示名字栏，头像就成为承载身份信息的主体：组件会自动将 `name` 填入头像的 `alt` 与卡片的 `title` 悬停提示，这与 MediaWiki 内链默认自带页面名提示的习惯一致。在异格干员列表这类需要区分同名形态的场景下，可以通过透传的 `title` 属性补充说明，例如设为「陈（原型）」。

## Vue API

### AkOpCard

<PropsTable of="AkOpCard" />

### AkOpGrid

干员卡响应式网格容器，仅提供默认插槽，用于放置若干 `AkOpCard`。

## CSS 实现

纯 HTML 或 Wiki 模板中，整张卡片最外层使用 `.ak-op-card`（如果是整卡链接，请同时加上 `ak-not-prose`），通过 `data-rarity="1–6"` 驱动稀有度配色，并按需追加 `.ak-op-card--sm`、`.ak-op-card--lg`、`.ak-op-card--rail` 或 `.is-current`。

卡片内部先放置头像容器 `.ak-op-card__portrait`（内含头像 `<img>` 以及按需添加的四个角标容器 `.ak-op-card__prof`、`.ak-op-card__rarity`、`.ak-op-card__elite`、`.ak-op-card__badge`），其后放置名称栏 `.ak-op-card__name` 与可选副标 `.ak-op-card__sub`。多张卡片成排展示时，外层包裹 `.ak-op-grid` 即可自动排布。

<CssClasses :files="['arknights/op-card.css']" />
