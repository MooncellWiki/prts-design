---
title: SP 标签 Sp
component: sp
---

用于展示技能的技力（SP）相关信息，包含三个独立的小组件：

- **SP 回复类型 `AkSp`**：标识技力的回复方式，配色与游戏内及现网模板 <code v-pre>{{技能类型}}</code> 保持一致——绿色为自动回复（`#8EC31F`），橙色为攻击回复（`#FC793E`），黄色为受击回复（`#F4AF09`），紫色为被动回复（`#C289E3`，仅在特殊条件下回复技力），灰色为被动（`#808080`）。详见[色彩 · 技能 SP 回复类型色](/foundations/color#技能-sp-回复类型色)。
- **触发方式 `AkSpTrigger`**：包含「手动触发」与「自动触发」，两者均沿用现网的灰底白字样式（`#808080`），依靠文字本身区分。
- **数值芯片 `AkSpValue`**：分别表示技力消耗（游戏 `skill_sp_cost_bkg` 风格的荧光绿底配闪电）、初始技力（`▶`）与持续时间（`⏱`）。三枚芯片高度与内边距一致，左侧图形由单色 SVG mask 绘制——不采用彩色 emoji，避免不同系统下闪电字符基线不稳导致并排错位。

[技能卡](/arknights/skill)、[技能全等级表](/arknights/skill-sheet)和[技能参数矩阵](/arknights/skill-matrix)均由这组小组件拼装而成。

## SP 类型与触发方式

标签默认显示游戏内的标准文案，也可以写在默认插槽中自定义。悬停提示默认为游戏内原版说明（例如「每次攻击回复1点技力」「技力达到需求并满足开启条件后，需要玩家手动开启的技能」）；可通过 `tip` 改写提示文本，或设 `tip=false` 关闭提示。被动技能没有技力机制，默认不显示提示。

@demo Sp/Types

## 数值芯片

常规场景下通过 `value` 传入具体数值；用作表格列头图例（如显示「消耗」「初始」「持续」）时，把文字写在默认插槽中即可。芯片自带对应的默认悬停解释（例如「消耗：该技能所需要消耗的技力数」）。

@demo Sp/Values

## 可访问性

为了与游戏界面及玩家长期习惯保持一致，自动回复（绿底白字）与受击回复（黄底白字）保留了原版配色，尽管其文字对比度低于 4.5:1 标准。因此每枚标签都附带了游戏原版说明气泡，确保信息不只靠颜色区分。

数值芯片左侧的图标使用 CSS mask 绘制，屏幕阅读器无法直接识别。传入 `value` 时，组件会在数字前自动补充一段 `.ak-sr-only` 名称（例如读作「消耗36」）。长度为一两句话的说明气泡会自动启用可折行的宽提示框 `.ak-tip--wide`。

## Vue API

### AkSp

<PropsTable of="AkSp" />

### AkSpTrigger

<PropsTable of="AkSpTrigger" />

### AkSpValue

<PropsTable of="AkSpValue" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，直接使用对应的语义类名即可：

- **回复类型**：`.ak-sp`（默认自动回复），搭配 `.ak-sp--attack`、`.ak-sp--hit`、`.ak-sp--passive-recovery` 或 `.ak-sp--passive`；
- **触发方式**：`.ak-sp-trigger`；
- **数值芯片**：`.ak-sp-cost`（消耗）、`.ak-sp-init`（初始）与 `.ak-sp-dur`（持续）。

回复类型对应的颜色 CSS 变量为 `--ak-sp-auto`、`--ak-sp-attack`、`--ak-sp-hit`、`--ak-sp-passive-recovery` 与 `--ak-sp-passive`。当数值芯片放入表格单元格中时，字体会自动切回正文字体以确保数值纵向对齐，详见[技能全等级表 · 表格里的数字](/arknights/skill-sheet#表格里的数字)。

<CssClasses :files="['arknights/sp.css']" />
