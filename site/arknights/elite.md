---
title: 精英化 Elite
component: elite
---

精英化组件用于展示静态的精英阶段图标与标签文字，文字采用粗体小号 Bender 字体。图标直接使用游戏 `elite_hub` 中的白色线稿原图，浅色主题下会由 CSS 自动反色为深色，详见[方舟装饰元素 · 白色线稿图标](/foundations/decoration#白色线稿图标)。图片地址由调用方传入，常规尺寸使用 `elite_N.png`，大号尺寸使用 `elite_N_large.png`。

::: tip 静态展示与交互切换的分工
本组件只负责静态读数或解锁条件展示；如果页面需要让读者**交互切换**精英阶段（如属性计算器或攻击范围预览），请改用[阶段选择器](/arknights/phase-tabs)。
:::

## 阶段、等级与大图标

- 传入 `phase`（`0`、`1` 或 `2`）会自动生成默认文字「精英零 / 精英一 / 精英二」。
- 追加 `level` 后会在阶段名后拼接等级，例如「精英二 Lv60」，常用于模组或档案的解锁要求。
- 有文字展示时，图标视为纯装饰，自动设置 `alt=""`；传入 `:text="false"` 只显示图标时，组件会自动使用阶段名或 `label` 作为图片的 `alt` 文本。
- 设置 `size="lg"` 会将图标放大至 28px 高，适合搭配大图素材使用。

@demo Elite/Phases

## 自定义文字

通过 `text` 可以替换默认的阶段文案，常见于精英化材料表的行头（「提升至精英阶段 1 等级 1」），也常用来复用于专精材料表（只需换上专精小图标 `specialized_tiny_N.png`）。如果文案中需要包含链接或加粗样式，直接写在默认插槽里即可。天赋条件表中附加的「· X模组 2级」等补充信息建议写在组件外部。

@demo Elite/Text

## Vue API

<PropsTable of="AkElite" />

## CSS 实现

纯 HTML 或模板中使用 `<span class="ak-elite">` 包裹图标 `<img>` 与文字，大号尺寸追加 `.ak-elite--lg`。样式表为图标预设了固定宽度的占位盒（默认 `22px`，大号 `38px`），确保不同宽高比的精英化原图在纵向列表或表格列中文字起点整齐对齐。

当该组件放进表格单元格或键值表的 `<dd>` 中时，其中的数字会自动通过 `table-numerals.css` 回退为等宽正文字体，详见[字体与排版 · Bender 字体的使用边界](/foundations/typography#bender-字体的使用边界)。

<CssClasses :files="['arknights/elite.css']" />
