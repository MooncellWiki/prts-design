---
title: 关卡 Stage
component: stage
---

用于展示关卡入口与摘要信息的卡片组件。左列以大号展示字体标出关卡编号，右列显示关卡名称与一行元信息（如理智消耗、推荐等级）。传入 `href` 后整张卡片会变为链接，悬停时边框转为强调色。适合用于关卡页页头、档案中的「前往关卡页」入口以及首页「近期新增」列表。

## 关卡类型

通过 `variant` 可以为磨难（`hard`）、EX（`ex`）和剧情（`story`）关卡在左侧添加 4px 色条，与 1px 边框直角相接（详见[装饰 · 色条与细框](/foundations/decoration#色条与细框)）；普通关卡不添加色条。

编号下方的小字通过 `caption` 传入，常用于标注章节或关卡类型。元信息行内置两项常用字段：`sanity` 展示理智消耗（六边形图标配数字），`level` 展示推荐等级（自动显示为「推荐 **LV.30**」）；其他补充信息放入 `#meta` 插槽，会追加在行末。

@demo Stage/Variants

## 紧凑

当不传入任何元信息（省略 `sanity`、`level` 与 `#meta`）时，关卡名称会直接作为网格的第二列，并支持单行省略号截断。这种紧凑布局适合首页「近期新增」等按活动或章节分组的关卡列表。由于列表中关卡编号本身已经标明了关卡类型，建议不再叠加左侧色条，避免信息重复。

@demo Stage/Compact

## 行内关卡号与理智

除卡片组件外，还提供两个适合嵌入正文或解锁条件的行内小件：`AkStageCode` 将关卡号渲染为黑白反色的展示字小块（`variant="hard"` 切换为红底白字），关卡号写在默认插槽中；`AkSanity` 则用于单独展示理智消耗。

@demo Stage/Inline

## 可访问性

- 整块作为链接渲染的 `AkStage` 与链接形式的 `AkStageCode` 会自动添加 `ak-not-prose` 类，防止正文排版中的 `a:visited` 规则将卡片文字或反白字染成已访问链接色，详见[设计理念 · 正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)。
- 理智图标由 CSS 剪裁为六边形，屏幕阅读器无法直接识别。`AkSanity` 在数字前补充了一段仅供读屏可见的「理智」前缀，读作「理智 21」，不会只剩下一个孤立的数字。

## Vue API

### AkStage

<PropsTable of="AkStage" />

### AkStageCode

<PropsTable of="AkStageCode" />

### AkSanity

<PropsTable of="AkSanity" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，关卡卡片外层使用 `.ak-stage`（若整张卡直接是 `<a>` 链接，请加上 `ak-not-prose`），按类型追加 `.ak-stage--hard`、`.ak-stage--ex` 或 `.ak-stage--story`。内部左列为 `.ak-stage__code`（小字副标用 `<small>`），右列为 `.ak-stage__name` 与可选的元信息行 `.ak-stage__meta`。

行内元素可直接使用 `.ak-stage-code`（磨难红底加 `.ak-stage-code--hard`）与 `.ak-sanity`。

<CssClasses :files="['arknights/stage.css']" />
