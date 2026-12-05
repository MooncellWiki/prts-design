---
title: 区块标题 Heading
component: heading
---

面向模板、首页与小工具的区块标题组件：主体为中文标题，左侧带有 8px 主色粗竖条，可选配一段大写英文副题（例如「危机合约 CONTINGENCY CONTRACT」）。

英文副题只起装饰点缀作用，中文负责传递核心信息。请将双语标题留给专题页或活动页头这类每页仅有一两处的主标题；页面内成组出现的常规区块标题只写中文即可（详见[字体与排版 · 双语标题与拉丁装饰字](/foundations/typography#双语标题与拉丁装饰字)）。

编辑在 Wiki 正文中书写的 `== 章节 ==` 标题由皮肤的 MediaWiki 内容样式自动美化（左色条配细底线），无需使用本组件。

## 变体与尺寸

- **默认形态**：左侧 8px 主色粗竖条。
- **底线形态（`variant="underline"`）**：改为通栏细底线配左段 120px 主色粗强调线。
- **大号尺寸（`size="lg"`）**：使用 `display` 级别字号，适合专题页与活动页头。

@demo Heading/Variants

## 叠放与右侧附加

- **`stack`**：将英文副题叠放到中文标题上方充当眉题，适合展示章节号或活动代号。
- **`#extra` 插槽**：将附加内容推至标题行最右侧，例如「干员一览 ›」跳转链接或首页的功能开关。

在手机等窄屏设备（`< 640px`）上，同时带有英文副题和右侧附加内容的标题如果单行排不下，英文副题会自动折行叠放到标题下方，右侧附加内容保留在右下角对齐；不带右侧附加的标题则保持原样并排显示。

@demo Heading/Extra

## 无障碍

- 组件通过 `level`（默认 `h2`）输出真实的 `h1`–`h6` 标题元素，正常纳入页面文档大纲。请严格按照内容层级选择 `level`，不要为了调整字号而跳级——字号应由 `size` 控制。
- 英文副题带有 `lang="en"` 以便屏幕阅读器按英文发音，且放置在标题标签外部，不会混入标题的可访问名称中。

## Vue API

<PropsTable of="AkHeading" />

## CSS 实现

在模板或纯 HTML 中，以 `.ak-heading` 为容器，内部放入标题标签 `.ak-heading__title`，按需添加英文副题 `.ak-heading__en` 与右侧附加区 `.ak-heading__aside`：

```html
<!-- 默认并排 -->
<div class="ak-heading">
  <h2 class="ak-heading__title">技能</h2>
  <span class="ak-heading__en" lang="en">Skills</span>
</div>

<!-- 叠放眉题（将英文副题写在标题前面） -->
<div class="ak-heading ak-heading--stack">
  <span class="ak-heading__en" lang="en">Chapter 08</span>
  <h2 class="ak-heading__title">怒号光明</h2>
</div>
```

需要底线样式或大号展示字时，在容器上叠加 `.ak-heading--underline` 或 `.ak-heading--lg`。组件内的 `h1`–`h6` 已通过 `title-reset.css` 隔离，不会叠加上 MediaWiki 正文章节标题的默认色条和底线。

<CssClasses :files="['components/heading.css']" />
