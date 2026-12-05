---
title: 技能全等级表 SkillSheet
component: skill-sheet
---

**干员页面正文的技能展示默认使用这个组件**。它延续现网 prts.wiki 的呈现方式，在一张表格中完整列出 1–7 级与专精 Ⅰ–Ⅲ 的全部数据，将初始、消耗与持续三列数值对齐以便上下直接对比，不做「一次只选一个等级查看」的折叠切换器。表格顶部是一张不含数值行的宽版[技能卡](/arknights/skill)（名称行自动与图标垂直居中），列头直接复用 [SP 数值芯片](/arknights/sp)作为图例。

另一种对比方式是[技能参数矩阵](/arknights/skill-matrix)，将描述只写一遍、等级横向排布。一般而言，技能描述较长或变动参数多于三四个时更适合使用全等级表；描述简短或更看重手机端竖向空间时可选用参数矩阵。

## 全等级表

`levels` 数组中的每一项代表一个等级（第 8–10 项为专精 Ⅰ–Ⅲ，三星及以下干员只传 7 项）。组件可以直接接收游戏数据 `skill_table` 的结构：

- `description` 传入游戏原始标记描述模板，`vars` 传入该等级对应的 blackboard 数据，内部交由 [AkRichText](/arknights/rich-text) 自动填充数值并着色；
- `init`、`cost`、`duration` 对应初始、消耗与持续三列数值，留空的单元格会自动显示「—」。

传入 `highlight` 可高亮指定等级的行（常与[技能等级选择](/arknights/skill-levels)联动）；传入 `terms` 可为描述中的术语（如「晕眩」）提供悬停说明。表头的宽版技能卡通过 `#header` 插槽传入。

@demo SkillSheet/Basic

## 攻击范围与注释

如果技能拥有特殊的攻击范围，可以放在表头技能卡的 `#aside` 右侧槽中。表格底部的补充注释（如「※不可对空」）放入 `#footer` 插槽，每条注释使用一个 `<p>` 元素。如果需要自定义某一等级的描述排版，可使用 `#description` 作用域插槽（参数为 `{ row, level }`）。

@demo SkillSheet/Notes

## 表格里的数字

样式文件 `table-numerals.css`（在所有方舟组件之后加载）约定了一条全站统一规则：**数据表格里的数字一律使用正文字体，不使用 Bender 字体**。Bender 字体中的数字为比例宽度，字库子集不包含等宽数字特性（`tnum`），在小字号下也容易发虚，成列排版时难以对齐（详见[排版 · Bender 字体的使用边界](/foundations/typography#bender-字体的使用边界)）。

技能全等级表、[技能参数矩阵](/arknights/skill-matrix)、[天赋条件表](/arknights/talent-table)和键值表本身已经按正文字体设定。`table-numerals.css` 主要用于兜底处理放进 `td`、`th` 或键值表 `dd` 中的各类 HUD 小组件——例如 SP 芯片、精英化标签、道具数量角标和信赖值等——把它们的字体自动切回正文字体，同时保持原有的字重、字号与颜色。表格之外的面板级数字（如属性面板、统计数字、独立技能卡中的芯片）不受此规则影响。

## Vue API

<PropsTable of="AkSkillSheet" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，外层容器使用 `.ak-skill-sheet`，内部自上而下放入三部分：

1. **表头技能卡**：一张不带数值行的宽版技能卡 `.ak-skill.ak-skill--wide`；
2. **等级数据表**：`table.ak-skill-table`。三类列宽由 `.lv`（等级）、`.desc`（描述）与 `.num`（数值）控制，空数值单元格会自动显示「—」。专精行添加 `tr.is-mastery`，第 7 级与专精 Ⅰ 之间会自动出现一道较深的分隔线；需要高亮当前等级时为对应行添加 `tr.is-hl`；
3. **底部注释**（可选）：放入 `.ak-skill-sheet__note` 容器，每条注释使用一个 `<p>`。

在窄屏设备上，数值列会自动收窄，表头的 SP 芯片会自动隐藏文字、只保留图形以节省横向空间。

<CssClasses :files="['arknights/skill-sheet.css']" />
