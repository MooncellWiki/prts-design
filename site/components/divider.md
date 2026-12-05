---
title: 分隔线 Divider
component: divider
---

用于分隔相邻的内容区块或同一行内的多个元素。在默认插槽中传入文字即可呈现居中带文字的分隔线，添加 `vertical` 则切换为行内竖线。

## 变体与文字

- **默认**：1px 实线（渲染为 `<hr>`），上下各留 24px 间距。
- **`accent`**：高度 2px，左侧带有 80px 主色强调段、右侧衔接细线，适合章节收尾。
- **`stripes`**：6px 高的警示斜纹带，适合「以下为存档」等强提醒分界。
- **带文字分隔**：在默认插槽中填写文字时，呈现为两侧线段配居中大写小号标签（带 `role="separator"`）。带有文字时 `variant` 属性不生效。

@demo Divider/Variants

## 竖线分隔

设置 `vertical` 会渲染为高 `1em`、宽 `1px` 的行内竖线，左右各留 8px 间距，适合隔开同一行中的多个条目（例如页面操作项，或干员的分支、编号与势力）。组件会自动输出 `role="separator"` 与 `aria-orientation="vertical"`。

@demo Divider/Vertical

## Vue API

<PropsTable of="AkDivider" />

## CSS 实现

在模板或纯 HTML 中，根据分隔形式选用对应的语义化标签：

```html
<!-- 横向分隔线（可叠加 .ak-divider--accent 或 .ak-divider--stripes） -->
<hr class="ak-divider">

<!-- 带文字的横向分隔线 -->
<div class="ak-divider ak-divider--text" role="separator">存档内容</div>

<!-- 行内竖线分隔符 -->
<span>近卫</span>
<span class="ak-divider ak-divider--vertical" role="separator" aria-orientation="vertical"></span>
<span>剑豪</span>
```

<CssClasses :files="['components/divider.css']" />
