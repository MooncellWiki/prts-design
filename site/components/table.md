---
title: 数据表 Table
component: table
---

数据表用于模板与小工具渲染结构化数据：采用 1px 外框、表面 2 底色的表头（小号大写文字配 2px 粗底线）、行悬停高亮，以及右对齐等宽的数字列。

::: tip 与 Wiki 正文表格的分工
编辑在百科正文中编写的表格请继续使用 `.wikitable`（皮肤为其单独定制了样式，并支持竖排行头等 Wiki 用法）；数据表 `.ak-table` 与 `AkDataTable` 专用于模板和小工具输出的数据表格。
:::

## 基本用法

在 Vue 中使用 `AkDataTable`：`columns` 用于定义列（`key` 对应取数键名 `row[key]`，`title` 为表头文案，`num` 标记数字列），`data` 传入行数组，`row-key` 指定每行的唯一标识。

开启 `striped` 可显示斑马纹；通过 `row-class-name` 可按条件为行添加自定义类名，例如返回 `is-selected` 可用淡主色底高亮当前阶段或选中行。

@demo Table/Basic

## 排序与自定义单元格

在列定义中配置 `sorter: true`（默认按 `row[key]` 排序：数字按大小比较，文字按中文排序）或传入自定义比较函数，表头就会变为可点击状态，依次在「升序 → 降序 → 原顺序」间切换。排序状态通过 `v-model` 绑定（结构为 `{ key, order }`，其中 `order` 取 `aria-sort` 的标准值 `ascending` 或 `descending`），当前排序列自动标注 `aria-sort` 并由 CSS 绘制排序箭头。

如需自定义单元格展示方式，可以在 Vue 单文件组件中使用 `#cell-<列 key>="{ row, index, value }"` 具名插槽，或在列定义中编写 `render(row, index)` 返回 VNode。两者同时存在时，插槽优先。

@demo Table/Sort

## 紧凑模式与空数据

设置 `compact` 会收紧单元格内边距（上下 4px、左右 8px）。当 `data` 为空时，表格会跨整行展示 `#empty` 插槽的内容（默认为「暂无数据」）。

@demo Table/Compact

## 可访问性

- 可排序列的表头内部渲染为 `<button>`（遵循 [WAI-ARIA Sortable Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) 规范）：外观与普通表头文字一致，支持 `Tab` 键聚焦以及 `Enter` / 空格键切换排序。`aria-sort` 仅标注在当前正在排序的列上。
- 当页面中没有相邻标题说明表格内容时，请通过 `label` 为表格补充无障碍名称。

## Vue API

<PropsTable of="AkDataTable" />

列定义 `DataTableColumn<T>`：

| 字段 | 类型 | 说明 |
|---|---|---|
| `key` | `string` | 列标识，同时作为默认取值字段（`row[key]`）；`#cell-<key>` 插槽也按它匹配 |
| `title` | `string` | 表头文字 |
| `num` | `boolean` | 标记为数字列：右对齐并启用等宽数字（`.num`） |
| `sorter` | `boolean \| (a, b) => number` | 启用排序：`true` 按 `row[key]` 自动比较，或传入升序比较函数 |
| `render` | `(row, index) => VNodeChild` | 自定义单元格渲染函数 |
| `className` | `string` | 附加到该列 `th` 与 `td` 上的额外类名 |

## CSS 实现

如果不需要前端交互排序，直接编写原生 `<table class="ak-table">` 即可（在 Vue 组件中同样适用，无需套用 `AkDataTable`）。常用类名包括用于斑马纹的 `.ak-table--striped`、收紧内边距的 `.ak-table--compact`、标记数字列的单元格类名 `.num`，以及高亮整行的 `.is-selected`。给表头设置 `aria-sort="ascending"` 或 `aria-sort="descending"` 会自动绘制 ↑ / ↓ 箭头，模板输出静态排好序的表格时也能直接生效。

```html demo
<table class="ak-table ak-table--striped">
  <thead>
    <tr><th aria-sort="descending">阶段</th><th>等级上限</th><th class="num">生命</th><th class="num">攻击</th><th class="num">防御</th></tr>
  </thead>
  <tbody>
    <tr><td>精英零</td><td>50</td><td class="num">1684</td><td class="num">361</td><td class="num">221</td></tr>
    <tr class="is-selected"><td>精英一</td><td>80</td><td class="num">2188</td><td class="num">469</td><td class="num">288</td></tr>
    <tr><td>精英二</td><td>90</td><td class="num">2880</td><td class="num">610</td><td class="num">352</td></tr>
  </tbody>
</table>
```

<CssClasses :files="['components/table.css']" />
