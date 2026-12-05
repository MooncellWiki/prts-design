---
title: 技能卡 Skill
component: skill
---

用于展示单个技能在某一等级下的摘要信息，由 64px 技能图标（带游戏同款 SP 类型色描边和底部色条）、技能名称、[SP 回复类型与触发方式](/arknights/sp)、消耗 / 初始 / 持续数值以及底部描述组成。卡片右侧栏会自动撑满图标高度并上下两端对齐：名称行贴齐图标顶边，数值芯片行贴齐图标底边。

技能卡适合列表、侧边栏、干员卡片悬停预览等「一次只需看一个等级」的场景。**干员页面正文应使用[技能全等级表](/arknights/skill-sheet)或[技能参数矩阵](/arknights/skill-matrix)**，一次性展示全等级数据，不要用技能卡配切换器隐藏其余等级。

## 技能卡

`sp-type` 决定图标描边、底条以及 SP 类型标签的颜色：`auto` 为绿色（自动回复）、`attack` 为橙色（攻击回复）、`hit` 为黄色（受击回复）、`passive-recovery` 为紫色（被动回复）、`passive` 为灰色（被动）。`trigger` 控制手动触发或自动触发标签，被动技能省略即可。

`cost` 与 `init` 会渲染为 SP 数值芯片，`duration` 显示为持续时间（传入数字会自动按秒追加 `s`，例如「持续 25s」）；未传入的属性不会显示。技能描述写在默认插槽中，如果直接展示游戏原始标记，建议套一层 [AkRichText](/arknights/rich-text)。开启 `selected` 会呈现游戏内的选中状态（蓝色边框配左上角三角形角标）。

@demo Skill/Cards

## 未解锁状态

设置 `locked` 后，技能图标会变暗灰化并叠加锁形标识。需要在名称行末尾追加额外信息（例如「未解锁」标签）时，可使用 `#header-extra` 插槽。

@demo Skill/States

## 右侧槽与宽卡模式

只要传入 `unlock`（开放条件，可搭配 `unlock-icon` 精英化图标）或使用了 `#aside` 插槽（例如放置技能[攻击范围](/arknights/range)），技能卡就会自动切换为三栏宽卡 `.ak-skill--wide`；在窄屏环境下，右侧槽会换行显示。[技能全等级表](/arknights/skill-sheet)与[技能参数矩阵](/arknights/skill-matrix)的表头正是使用了一张不含数值行的宽版技能卡。

@demo Skill/Wide

## 外文别名

通过 `alias` 属性可以在技能名称后附加灰色小字外文名：`en` 为英文名（使用大写 Bender 字体 `.ak-en`），`ja` 为日文名，与中文名称基线对齐。干员页全等级表的表头卡就采用了这种排布。如需展示其他语言或带链接的别名，可通过 `#alias` 插槽覆盖（内容会放入 `.ak-skill__alias` 内）。

@demo Skill/Alias

## Vue API

<PropsTable of="AkSkill" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，外层容器使用 `.ak-skill`（启用三栏右侧槽时加 `.ak-skill--wide`，选中态加 `.is-selected`），内部包含以下区块：

1. **图标块 `.ak-skill__icon`**：按技力回复类型附加 `.ak-skill__icon--auto` / `--attack` / `--hit` / `--passive-recovery` / `--passive`（未解锁加 `.is-locked`），内部放置 `<img>`；
2. **中间信息列 `<div>`**：包含名称行 `.ak-skill__head`（依次放标题 `.ak-skill__name`、可选别名 `.ak-skill__alias` 以及 `.ak-sp` 和 `.ak-sp-trigger` 标签）与数值行 `.ak-skill__stats`；别名内部通常由英文 `<span class="ak-en">` 和日文 `<span>` 组成；
3. **右侧槽 `.ak-skill__aside`**（可选）：放置开放条件 `.ak-skill__open` 或攻击范围等；
4. **底部描述 `.ak-skill__desc`**（可选）：横跨整卡宽度展示技能描述。

::: tip 标题层级说明
技能名称默认渲染为 `<h4>`，可通过 `heading-level` 修改（干员页正文中通常使用 `3` 即 `<h3>`）。在 MediaWiki 皮肤中，`title-reset.css` 会自动清除章节标题的默认修饰样式。
:::

<CssClasses :files="['arknights/skill.css']" />
