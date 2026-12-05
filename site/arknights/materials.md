---
title: 材料表 Materials
component: materials
---

材料表用于展示精英化、技能升级和专精训练等成长阶段所需的素材清单，对应现网的 `Template:精英化材料` 与 `Template:技能升级材料`。组件采用两列对齐的网格布局：左列显示阶段或等级标识（小号大写 Bender 标签，可搭配精英化图标），列宽自动收紧至最宽的标签；右列按行排列该步骤所需的[道具](/arknights/item)，一行对应一步升级。

在 Vue 中使用时，将多个 `AkMaterialsRow` 放入 `AkMaterials` 容器即可。每行通过 `label` 设置左列文字，并在默认插槽中放置对应的 `AkItem`。放进材料表行中的 `AkItem` 若未显式声明 `size`，会自动以 `sm`（40px）尺寸渲染；若单独指定了 `size`，则以自身设置为准。

## 精英化材料

如果左列需要同时展示精英化图标与文字，请使用 `#label` 插槽。放进左列的白色线稿游戏图标在浅色主题下会自动反色，详见[方舟装饰元素 · 白色线稿图标](/foundations/decoration#白色线稿图标)。

@demo Materials/Promotion

## 技能升级材料与分段说明

需要在步骤之间插入解锁条件提示（例如「达到精英阶段 1 后解锁」）时，在对应行之前放置 `AkMaterialsDivider` 即可渲染一条横跨两列的虚线与说明文字。如果是数据驱动渲染，直接使用 `v-for` 循环输出各行即可。

@demo Materials/Skill

## 专精训练

左列的 `#label` 插槽支持嵌套其他组件，例如这里直接复用了更换过专精小图标的[精英化](/arknights/elite)组件作为行头。

@demo Materials/Mastery

## Vue API

### AkMaterials

<PropsTable of="AkMaterials" />

### AkMaterialsRow

<PropsTable of="AkMaterialsRow" />

### AkMaterialsDivider

<PropsTable of="AkMaterialsDivider" />

## CSS 实现

在纯 HTML 或 Wiki 模板中使用时，最外层容器为 `.ak-materials`（两列网格）。每一行由相邻的两个直接子元素组成：左侧是阶段标签 `.ak-materials__label`，右侧是道具列表 `.ak-item-list`（这也是 Vue 版 `AkMaterialsRow` 输出两个根节点的原因）。分段说明 `.ak-materials__divider` 会自动横跨两列。

左列中直接放入的 `<img>` 会被统一约束为 16px 高、22px 宽的对齐框，并自动跟随主题反色，避免不同高宽比的精英图标导致上下行文字错位。

<CssClasses :files="['arknights/materials.css']" />
