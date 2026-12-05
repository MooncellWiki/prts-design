---
title: 下拉菜单 Dropdown
component: dropdown
---

点击按钮后向下展开的操作或导航列表，常用于页面操作栏的「更多」菜单、用户菜单以及排序或语种切换。

菜单面板为 1px 边框配投影的悬浮卡片：悬停或键盘聚焦的菜单项会在左侧显示 2px 青色竖条与淡底色（与侧栏当前项和搜索高亮行保持一致），危险操作以红色文字标出，不同分组之间以细横线隔开。

## 基本用法

将触发元素（通常为 `AkButton`）放入默认插槽，通过 `options` 传入菜单项数组。选中某一项后会触发 `select(key, option)` 事件，随后自动收起菜单并将焦点归还至触发按钮。

- 普通菜单项的结构为 `{ key, label, icon?, disabled?, danger?, href? }`；传入 `{ type: "divider" }` 可插入一条分隔线。
- 当传入 `value` 时，组件自动转为单选菜单：当前选中项会获得 `.is-active` 高亮状态，并输出 `role="menuitemradio"` 与 `aria-checked`，打开菜单时焦点也会自动停留在当前项上。

@demo Dropdown/Basic

## 分组与链接项

- **分组菜单**：传入 `{ type: "group", label, children }` 可创建带小标题的分组，相邻分组之间会自动添加分隔线（与 MediaWiki 将 `#p-cactions`、`#p-tb` 等门户整合进一张卡片的展示方式一致）。
- **链接项**：带有 `href` 的菜单项会渲染为 `<a>` 链接，点击时正常跳转并同时触发 `select` 事件。
- **对齐方向**：当触发按钮靠近页面右侧边缘时，设置 `placement="bottom-end"` 可让菜单与按钮右对齐。

@demo Dropdown/Groups

## 键盘与无障碍

组件遵循 [WAI-ARIA 菜单按钮](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)规范：

| 焦点位置 | 按键 | 行为 |
|---|---|---|
| 触发按钮 | `Enter` / `空格` / `↓` | 打开菜单，焦点移至第一项（单选菜单则移至当前选中项） |
| 触发按钮 | `↑` | 打开菜单，焦点移至最后一项 |
| 菜单内 | `↓` / `↑` | 移至下一项或上一项（首尾循环；禁用项可停留但无法触发） |
| 菜单内 | `Home` / `End` | 移至第一项或最后一项 |
| 菜单内 | 字母或汉字 | 跳至下一个以该字符开头的菜单项 |
| 菜单内 | `Enter` / `空格` | 触发当前项（链接项执行跳转），收起菜单并将焦点还给触发按钮 |
| 菜单内 | `Esc` | 收起菜单，焦点回到触发按钮 |
| 菜单内 | `Tab` | 收起菜单，焦点按正常顺序移向后续元素 |

点击菜单外部区域也会自动收起。菜单容器带有 `role="menu"`，默认通过 `aria-labelledby` 复用触发按钮的文案作为名称（也可用 `label` 单独指定）；每个分组带有 `role="group"` 与 `aria-label`，视觉小标题对屏幕阅读器隐藏。

## Vue API

<PropsTable of="AkDropdown" />

`options` 对应的 TypeScript 类型 `DropdownMixedOption` 与 `DropdownOption` 均已从 `@mooncellwiki/prts-design-vue` 导出。

## CSS 实现

纯 HTML 或模板支持两种展开方式：

- **无脚本写法**：在 `.ak-dropdown` 内嵌套原生 `<details>`，以 `<summary>` 作为触发按钮，紧跟 `.ak-menu` 作为菜单面板，点击即可自动开合（皮肤的用户菜单和「更多」菜单即采用此方式）。
- **脚本控制写法**：直接在 `.ak-dropdown` 内放置触发按钮和 `.ak-menu`，通过脚本在 `.ak-dropdown` 上切换 `.is-open` 控制显示（Vue 版采用此方式）。需要右对齐时为 `.ak-menu` 添加 `.ak-menu--right`。

菜单内部结构可按需组合：

- **普通列表**：使用 `<ul class="ak-menu">`，项内可放 `<a>` 或 `.ak-menu__item`，搭配小标题 `.ak-menu__label`、分隔线 `.ak-menu__sep` 与危险项 `.ak-menu__item--danger`。
- **分组卡片**：外层改用 `<div class="ak-menu">`，内部放置多个 `<nav class="ak-menu__group">`，每组包含 `.ak-menu__label` 与 `<ul>`，相邻两组间会自动出现分隔线。
- **卡片抬头**：顶部可放 `.ak-menu__head` 显示用户名等信息；若抬头本身是跳转入口（如用户菜单中点击用户名进入用户页），写成 `<a class="ak-menu__head">` 并内置 `.ak-avatar` 和 `.ak-menu__head-name`，右侧会自动显示指向箭头。
- **正文隔离**：在 Wiki 正文内使用纯 HTML 下拉菜单时，请在外层添加 `ak-not-prose`，避免正文的列表符号与链接颜色渗入（详见[正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)）。

```html demo
<div class="ak-dropdown ak-not-prose"><details><summary class="ak-btn">下拉菜单 ▾</summary><ul class="ak-menu"><li class="ak-menu__label">页面操作</li><li><a href="#">移动</a></li><li><a href="#">保护</a></li><li class="ak-menu__sep"></li><li><a href="#" class="ak-menu__item--danger">删除</a></li></ul></details></div>
<div style="height: 170px"></div>
```

<CssClasses :files="['components/dropdown.css']" />
