---
title: 天赋卡 Talent
component: talent
---

用于展示单个天赋的摘要卡片，包含天赋名称、解锁条件（Bender 小字配精英化或潜能图标）和效果描述，外观为浅色底板搭配左侧强调色条。

天赋卡适合列表、侧边栏等只需查看最终效果的紧凑场景；**干员页面正文应使用[天赋条件表](/arknights/talent-table)**，在一张表内完整呈现各精英阶段和模组等级的变化。

## 天赋卡

通过 `requirements` 传入跟在天赋名后的解锁条件列表，每项为 `{ icon, text }`，图标地址由调用方提供。天赋描述写在默认插槽中；如果直接使用游戏原始标记，建议套一层 [AkRichText](/arknights/rich-text)（潜能加成 `<@ba.talpu>` 会显示为增益蓝色）。

@demo Talent/Basic

## Vue API

<PropsTable of="AkTalent" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，外层容器使用 `.ak-talent`，内部上方为标题行 `.ak-talent__name`（内含天赋名称与条件标签 `.ak-talent__req`），下方为描述正文 `.ak-talent__desc`。

<CssClasses :files="['arknights/talent.css']" />
