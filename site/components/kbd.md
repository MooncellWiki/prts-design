---
title: 键帽 Kbd
component: kbd
---

用于展示键盘快捷键提示。外观为 18px 高的直角小键帽，带有 1px 边框与略重的底边阴影（`inset 0 -1px`），内部使用 10px 粗体等宽字体，常用于面板页脚的键位说明、按钮右侧的快捷键标示，或正文中「按 `/` 搜索」这类行内提示。

表示组合键时，请将每个按键分别写成一枚键帽，把连接用的 `+` 号写在键帽外面。

## 快捷键提示

@demo Kbd/Basic

编辑在 Wiki 正文中直接书写的原生 `<kbd>`（不带类名）由 [MediaWiki 内容样式](/content/typography)自动换肤，尺寸略大并跟随正文字号缩放；`.ak-kbd` 则是面向界面控件的固定小号版本。页眉与搜索面板中的键帽由皮肤骨架提供深色底适配，无需额外处理。

## Vue API

`AkKbd` 仅包含默认插槽，传入按键名称（如 `Ctrl`、`K`、`Esc`、`↵`、`/` 等）即可，底层输出 `<kbd class="ak-kbd">`。

## CSS 实现

在模板或纯 HTML 中，直接为 `<kbd>` 添加 `.ak-kbd` 类即可；组合键的 `+` 写在标签外侧：

```html
<kbd class="ak-kbd">Ctrl</kbd> + <kbd class="ak-kbd">K</kbd>
```

<CssClasses :files="['components/form.css']" :blocks="['ak-kbd']" />
