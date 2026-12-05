---
title: 天赋条件表 TalentTable
component: talent-table
---

**干员页面正文的「天赋」一节默认使用这个组件**。它沿用现网 prts.wiki 的排版方式，用一张表格完整列出同一天赋在不同精英阶段或模组等级下的效果，每个天赋独立一张表（「第一天赋」「第二天赋」）。如果是在列表或侧边栏中只需要展示简要说明，请改用[天赋卡](/arknights/talent)。

## 条件表

`rows` 数组中的每一项对应一个解锁条件下的效果：

- `name`：天赋名称，相邻多行同名时会自动合并单元格；
- `condition`：解锁条件文字；如果条件格需要放入[精英化](/arknights/elite)图标等富内容，可使用 `#condition` 作用域插槽（参数为 `{ row, index }`）；
- `description`：天赋效果描述，支持游戏原始标记，由 [AkRichText](/arknights/rich-text) 渲染。

@demo TalentTable/Basic

## 潜能与算法开关

表头右侧提供两枚复选开关，组件自身维护切换状态，也可以通过 `v-model` 向外部同步：

- **潜能开关**（默认 `v-model`）：只要 `rows` 中有任意一行填写了潜能加成版描述 `potential`，该开关就会自动出现，加成差值通常用 `<@ba.talpu>（+1%）</>` 标出。勾选后表格切换为潜能版描述，开关上的文案与图标可通过 `potential-rank`（如「潜能5」）与 `potential-icon` 指定。
- **算法开关**（`v-model:calc`）：设置 `calc-toggle` 后显示。勾选后，描述中各项加成数值前会显示由 `AkCalc` 渲染的公式类型标记，表格底部同时展开图例行。四枚标记与现网保持一致：绿色 `+` 为直接加算，蓝色 `+` 为直接乘算，橙色 `+` 为最终加算，橙色 `×` 为最终乘算。图例末尾可通过 `#legend` 插槽追加「详见」链接。

如果需要在描述中插入 `AkCalc` 标记，需通过 `#description` 作用域插槽（参数为 `{ row, index, potential }`）自行渲染描述。包含潜能版本的行会调用该插槽两次，可根据布尔值 `potential` 判断当前渲染的是基础版还是潜能版。

@demo TalentTable/Toggles

::: tip 纯 CSS 与模板环境下的开关联动
Vue 版组件自带状态切换。在不使用 Vue 的 MediaWiki 模板或静态页面中，可借助 `input[data-toggle-class]` 约定驱动切换：勾选复选框时，皮肤脚本会为最近的 `data-toggle-target` 容器（默认向上查找 `table`）切换 `.is-pot` 或 `.is-calc` 类，详见[模板编写规范](/guide/templates)。
:::

## 可访问性

两枚开关均为带 `<label>` 的原生复选框，屏幕阅读器会清晰读作「潜能5加成」和「算法」。基础版与潜能版描述同时存在于 DOM 中并由 CSS 控制显隐，隐藏的一版采用 `display: none`，屏幕阅读器会自动跳过。`AkCalc` 带有 `role="img"`，向屏幕阅读器播报「直接乘算」等对应名称，鼠标悬停时也会显示同样提示。

## Vue API

### AkTalentTable

<PropsTable of="AkTalentTable" />

### AkCalc

<PropsTable of="AkCalc" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，外层表格使用 `table.ak-talent-table`，内部按以下三部分组织：

- **表头 `<thead>`**：三列分别使用 `.name`、`.cond`、`.desc`。在描述列表头中放置复选开关 `<label class="ak-check ak-talent-table__toggle">`，内部的 `<input type="checkbox">` 标注 `data-toggle-class="is-pot"` 或 `is-calc`；
- **表体 `<tbody>`**：每行包含天赋名 `td.name`（可配 `rowspan` 合并同名行）、条件 `td.cond` 与描述 `td.desc`。有潜能差异的行在 `td.desc` 内同时放置基础版 `.ak-talent-table__base` 与潜能版 `.ak-talent-table__pot`；
- **表尾 `<tfoot>`**（可选）：算法图例行使用 `tr.ak-talent-table__legend`，仅在表格开启 `.is-calc` 时显示。

给表格加上 `.is-pot` 可切换至潜能版描述；加上 `.is-calc` 可同时显示描述中的 `.ak-calc` 标记与表尾图例。在窄屏设备上，复选开关会自动折行到「描述」标题下方，不再右浮。表格内数字统一使用正文字体，详见[技能全等级表 · 表格里的数字](/arknights/skill-sheet#表格里的数字)。

<CssClasses :files="['arknights/talent-table.css']" />
