---
title: 模组 Module
component: module
---

模组卡片对应现网的 <code v-pre>{{模组}}</code> 模板（`.equiptemplate`），将单个模组的全部信息收纳在一张卡片中：包括模组图片、型号标识、名称、说明提示、模组故事、三阶段属性与效果变化、解锁任务，以及各阶段的解锁需求与消耗材料。

`color` 属性对应现网模板参数「类型颜色」，与游戏内模组类型的底色保持一致，控制型号色块与阶段进度条的颜色。支持 `red`、`blue`、`green`、`yellow` 和 `purple` 五种颜色；原型证章无需传 `color`，会保持默认灰色。

在 Vue 中使用时，模组的图片、型号、名称、颜色和说明提示通过 props 传入，故事正文写在默认插槽中；三阶段效果与解锁材料两张表的表头由卡片自动生成，只需在 `#stages` 插槽中放置 `AkModuleStage`、在 `#unlock` 插槽中放置 `AkModuleUnlock` 即可。解锁任务为纯文本时可直接传入 `tasks` 数组，如果任务描述中需要包含关卡链接，请改用 `#tasks` 插槽并写入 `<li>` 列表项。

## 完整模组卡片

- `AkModuleStage` 渲染三阶段效果表的一行：`stats` 对象按书写顺序排列属性加成并自动以绿字显示数值，`kicker` 用来显示黑白反色的小标签（如「特性追加」「天赋更新」），具体效果描述写在默认插槽中。
- `AkModuleUnlock` 渲染解锁与材料表的一行：在 `#requirement` 插槽中放置信赖、精英阶段或任务标签，在默认插槽中放置所需的[道具](/arknights/item)。

@demo Module/Full

## 故事折叠与展开

模组故事默认限制在 5 行高度内，并且允许在框内滚动阅读——与现网 <code v-pre>{{模组}}</code> 保持一致，读者无需展开也能读完全文。点击「全文阅读」会取消高度限制以完整展开，点击「收起全文」则恢复定高。无论是否展开，全文始终保留在 DOM 中，支持浏览器的页内查找。

在 Vue 中，展开状态由组件自身维护，同时也支持通过 `v-model` 绑定到外部，方便页面提供「全部展开 / 全部收起」一类的统一开关。

::: tip 纯 CSS / Wiki 模板中的展开开关
在纯 HTML 或 Wiki 模板中使用时，「全文阅读」开关依赖皮肤脚本（`skin.js`，预览站为 `preview.js`）提供的 `data-toggle-class` 约定：勾选复选框时，脚本会自动为 `data-toggle-target=".ak-module__main"` 切换 `.is-open` 类（详见[在 Wiki 模板中使用](/guide/templates)）。即使在关闭 JavaScript 的环境下，故事仍可在 5 行定高框内正常滚动读完。
:::

@demo Module/Collapse

## 原型证章

展示原型证章这类简短说明时，可传入 `:collapsible="false"` 让文本直接完整展开且隐藏折叠开关；省略 `color` 以保留默认灰色，再通过 `#header-extra` 插槽在标题后附加说明标签。

@demo Module/Original

## 键盘与可访问性

- 「全文阅读」由 `<label>` 包裹原生复选框实现，并通过 `aria-controls` 关联故事区域，支持 `Tab` 聚焦与 `Space` 切换。复选框本身在视觉上隐藏，键盘焦点框会绘制在整个开关标签上。
- 「说明 ⓘ」支持键盘聚焦，聚焦时与鼠标悬停一样弹出解释提示。
- 三段式阶段进度条标记了 `aria-hidden="true"`，屏幕阅读器会直接朗读「STAGE 1」等阶段文本，不会播报冗余装饰元素。

## Vue API

### AkModule

<PropsTable of="AkModule" />

### AkModuleStage

<PropsTable of="AkModuleStage" />

### AkModuleUnlock

<PropsTable of="AkModuleUnlock" />

## CSS 实现

纯 HTML 或 Wiki 模板中，最外层容器为 `.ak-module`，并通过 `data-color` 指定类型颜色（取值同 `color` 属性）。卡片内部由三块区域构成：

- **左侧图框 `.ak-module__img`**：放置模组图片 `<img>`。
- **右侧主区 `.ak-module__main`**：依次放置头部 `.ak-module__head`（含型号 `.ak-module__type`、标题 `.ak-module__name` 及可选提示 `.ak-module__hint`）、故事区域 `.ak-module__story` 和可选折叠开关 `.ak-module__more`。展开态在该容器上添加 `.is-open`。
- **底部数据区 `.ak-module__body`**：横跨卡片整宽，按需放置三阶段效果表 `.ak-module__stages`、解锁任务块 `.ak-module__tasks` 以及解锁需求与材料表 `.ak-module__unlock`。

<CssClasses :files="['arknights/module.css']" />
