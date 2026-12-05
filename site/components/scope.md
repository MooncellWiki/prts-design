---
title: 作用域 Scope
component: scope
---

PRTS Design 组件的字体、字号、行高与默认文字颜色不依赖宿主页面的 `<body>` 继承，而是由「样式作用域」统一提供。在 Arknights 皮肤页面中，`body.skin-arknights` 本身就是样式作用域；在 prts.wiki 的其他皮肤（如 Vector 2022）或站外独立页面中，则需要通过 `class="ak-scope"` 或 Vue 组件 `<AkScope>` 建立作用域。

只要套上了样式作用域，同一个小工具或组件无论运行在 Arknights 皮肤、其他 MediaWiki 皮肤还是站外页面，都会呈现完全一致的外观。关于不同环境下如何引入 CSS 样式，详见[在 Vue / 小工具中使用 · 不同环境下的样式来源](/guide/vue#不同环境下的样式来源)。

## 基本用法

在 Vue 应用或小工具的最外层包裹一层 `<AkScope>`：

```vue
<template>
  <AkScope>
    <!-- 小工具的整棵组件树 -->
  </AkScope>
</template>
```

::: tip 无需区分当前皮肤
在 Arknights 皮肤中，页面 `body` 本身已作为样式作用域，再包裹一层 `<AkScope>` 不会带来额外开销或样式冲突。编写 `prts-widgets` 等小工具时，建议一律在根节点包裹 `<AkScope>`，无需在代码里手动判断当前皮肤。
:::

## 局部主题

传入 `theme="dark"`（终端暗色）或 `theme="light"`（档案亮色）可以让当前区域固定使用指定配色，不受外层页面主题影响。设计变量（`tokens.css`）在更近的 `.ak-scope[data-theme]` 祖先节点上重新声明后，会自动覆盖外层继承的变量值。

指定 `theme` 时，作用域还会同步切换自身的画布背景色（`--ak-bg-canvas`），避免深色模式下的浅色文字直接显示在宿主页面的白底上。不传 `theme` 时，作用域默认跟随外层页面主题（依次读取 `<html>` 上的 MediaWiki 主题类与 `data-theme`，均未设置时跟随系统配色）。

@demo Scope/Theme

## 使用时的注意事项

- **组件内夹杂的普通正文保持宿主风格**：样式作用域只隔离带有 `ak-` 类名的组件元素和 `ak-not-prose` 区域。如果在组件内部直接书写不带 `ak-` 类、也不在 `ak-not-prose` 里的普通段落、列表或链接，它们会继续沿用宿主页面本身的正文排版。
- **以 `<a>` 为根节点的组件需声明交互态颜色**：开发新组件时，如果组件根节点是 `<a>` 且文字颜色不是继承色（如 `.ak-btn`、`.ak-stage-code`、`.ak-op-card`、`a.ak-card`、`a.ak-item`），请将文字颜色规则一并写到 `:visited`、`:hover`、`:active` 上，避免在非 Arknights 宿主中被全局链接样式覆盖。关于整块隔离的用法，另见[设计理念 · 正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)。
- **使用 `h1`–`h6` 的组件标题需提升选择器权重**：如果组件允许自由指定 `h1`–`h6` 作为标题标签，除了单个类选择器外，请补写一条 `:is(h1, h2, h3, h4, h5, h6).ak-x` 选择器，防止被 Vector 2022 的 `.mw-body h3` 等规则覆盖。

::: details 跨宿主样式隔离的底层原理与校验机制
在 Arknights 皮肤下，全局基底与表单样式已由 `base/` 全页提供，因此 `scope.css` 中的宿主隔离规则全部附带 `:not(.skin-arknights *)`，仅在非 Arknights 宿主中生效。具体包含五部分处理：

1. **重置继承的文字属性**：将宿主容器向下继承的 `letter-spacing`、`text-align`、`white-space` 等文字属性恢复为初始值，仅将 `overflow-wrap` 设为与 Arknights 皮肤正文一致的 `break-word`，避免长 URL 或长字符串撑破容器。
2. **补齐全局基础体验**：在作用域内部还原 `base/root.css` 提供的滚动条样式、文本选区背景、键盘焦点环以及 `prefers-reduced-motion` 减弱动效规则。
3. **重置宿主的元素级侵入规则**：Vector 2022 等宿主会为 `h1`–`h6`、`li`、`img`、`code` 等标签设置全局样式。作用域会以权重 `(0,0,1)` 的 `revert` 规则，在 `ak-` 组件元素、组件元素直接包裹的 `<img>` 以及 `ak-not-prose` 子树内将其恢复为浏览器默认值；对于宿主带类名上下文的规则（如 `.mw-body p` 段距、`.mw-parser-output a` 断词），则在对应范围内以相同权重重置。由于重置规则权重很低，组件自身的类名样式仍可正常生效。
4. **同步原生表单元素外观**：组件内部使用的 `<button>`、`<input>`、`<select>`、`<textarea>` 和勾选控件，底层依赖 `base/forms.css` 提供的统一外观（去除浏览器默认风格、对齐正文字体、自绘复选与单选框）。作用域会在非 Arknights 宿主中补齐一套选择器权重完全一致的规则，并由 `scripts/css-order.ts` 自动校验两边完全同步。
5. **隔离 `ak-not-prose` 内的全局链接规则**：宿主的全局 `a`（`0,0,1`）及 `a:visited` / `a:active` / `a:hover` / `a:focus`（`0,1,1`）规则会把整块可点击的卡片链接染成蓝色链接色或添加下划线。作用域在 `ak-not-prose` 子树中，按相同权重且更靠后的加载顺序将这些链接恢复为继承文字色并去掉下划线，而组件自身的链接样式随后加载生效。在 Arknights 皮肤中，正文链接规则本身已排除 `ak-not-prose`，无需这段隔离。

**自动化校验**：Arknights 皮肤、Vector 2022 与站外纯 HTML 三种宿主的外观一致性由 `pnpm e2e --project=hosts`（`e2e/hosts.spec.ts`）逐元素比对保障，完整覆盖静态、`:hover`、`:focus-visible` 与 `:visited` 状态；开发时也可通过对照页 `preview/gallery.html?host=akds|vector|bare` 直接检查。
:::

## Vue API

<PropsTable of="AkScope" />

## CSS 实现

在纯 HTML、小工具或模板输出的最外层容器上添加 `class="ak-scope"` 即可；如需指定局部主题，再补充 `data-theme="dark"` 或 `data-theme="light"`：

```html
<!-- 跟随页面主题 -->
<div class="ak-scope">
  <!-- 组件内容 -->
</div>

<!-- 固定使用深色终端主题 -->
<div class="ak-scope" data-theme="dark">
  <!-- 组件内容 -->
</div>
```

<CssClasses :files="['scope.css']" />
