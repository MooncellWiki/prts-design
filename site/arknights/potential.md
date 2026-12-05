---
title: 潜能 / 专精 Potential
component: potential
---

展示干员的潜能等级（1–6）与技能专精等级（1–3）游戏图标，素材来自游戏解包图集 `potential_hub` 与 `specialized_hub`。这类图标自带颜色，不会随主题反相，因此默认配有一块固定的深色底座，在明暗双主题下保持一致的视觉对比。如果图标已经位于深色背景上，或需要作为行内小图使用，可以通过 `bare` 属性去掉底座。

## 潜能

`AkPotential` 会根据 `value`（1–6）自动生成默认的替代文本「潜能 N」。如果图标旁边已经写明了「潜能 N」文字，可以将 `label` 设为空字符串 `""`，把图标作为纯装饰元素处理，例如[潜能提升一览](/arknights/pot-list)就是这样使用的。对应的游戏图标文件命名为 `potential_{N−1}.png`（例如潜能 1 对应 `potential_0.png`）。

@demo Potential/Potentials

## 专精

`AkSpecialization`（对应样式类 `.ak-spec`）与潜能图标使用同一套深色底座。传入 `value`（1–3）后会自动生成默认的替代文本「专精 N」。如果需要在技能等级切换条中使用小尺寸专精图标，请参考[技能等级选择](/arknights/skill-levels)。

@demo Potential/Specialization

## Vue API

### AkPotential

<PropsTable of="AkPotential" />

### AkSpecialization

<PropsTable of="AkSpecialization" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，用 `.ak-potential` 或 `.ak-spec` 包裹 `<img>` 即可得到深色底座与 20px 统一图标高度；需要隐藏底座和内边距时，追加 `.ak-potential--bare` 或 `.ak-spec--bare`。游戏原图的引用方式见[图标 · 游戏图标](/foundations/icons#游戏图标)。

<CssClasses :files="['arknights/potential.css']" />
