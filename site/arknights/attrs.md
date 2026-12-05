---
title: 属性面板 Attrs
component: attrs
---

属性面板用于呈现干员的基础属性读数，沿用游戏内 HUD 的视觉样式：大号 Bender 数字搭配上方的英文缩写与中文名称。面板采用等宽自适应网格布局，每格最小宽度为 140px，空间不足时自动换行，格子之间以 1px 细线分隔。

干员页面「属性」章节的交互式属性计算器（对应现网 `Widget:PropertyCalc`）使用此组件来展示实时数值；按精英阶段和等级并列展示的四档属性对比表则继续使用标准 `wikitable`（Bender 字体不宜用于多行表格数字列，详见[字体与排版 · Bender 字体的使用边界](/foundations/typography#bender-字体的使用边界)）。

在 Vue 中，将多个 `AkAttr` 放入 `AkAttrs` 容器即可，每个 `AkAttr` 代表一项属性的标签、数值与可选单位。

## 属性面板

生命、攻击、防御、法术抗性这四项基础属性可以加上 `accent`，在格子顶部显示一条 2px 主色强调线；部署费用、阻挡数、攻击间隔、再部署时间等部署类属性则保持默认样式不加色线。数值后的单位通过 `unit` 传入，会以小号灰色文字紧跟在数字右侧。

@demo Attrs/Panel

## 紧凑模式

给 `AkAttrs` 加上 `compact` 后，属性名称和数值会改为左右排布，数值字号也同步缩小到正文大小。这种形态适合放在表格侧栏，或用于「综合体检测试」这类直接以中文作为属性名的短读数场景。如果数值需要自定义颜色或富文本格式，可以直接写入默认插槽来替代 `value` 属性。

@demo Attrs/Compact

## Vue API

### AkAttrs

<PropsTable of="AkAttrs" />

### AkAttr

<PropsTable of="AkAttr" />

## CSS 实现

纯 HTML 或模板写法中，外层容器使用 `.ak-attrs`（紧凑模式追加 `.ak-attrs--compact`），每个属性格为 `.ak-attr`（四维强调项追加 `.ak-attr--accent`）。格子内部依次放置属性标签 `.ak-attr__label` 和数值 `.ak-attr__value`；标签里的中文名包裹在 `<span class="cn">` 中以恢复正文字体，数值后的单位使用 `<small>` 标签即可。

<CssClasses :files="['arknights/attrs.css']" />
