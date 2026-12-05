---
title: 按钮 Button
component: button
---

## 变体

按钮按动作权重提供多种视觉变体：

- `primary` 采用主色实底，用于一个区域内最核心的主操作，同一区域只放一枚。
- `contrast` 采用高对比度黑白反转样式，源自游戏内 `btn_on` 按钮，适合「开始行动」这类强确认动作。
- `danger` 用于不可逆的破坏性操作，可叠加警示斜纹（`stripes`）强化提示。
- `link` 呈现为行内链接形态，适合段落中的次要动作。

完整的选用建议请参考[按钮使用指南](/components/button/guidelines)。

@demo Button/Variants

## 尺寸

提供五档高度（24 / 30 / 36 / 44 / 56px）。默认高度为 36px，与输入框和原生表单元素保持一致，并排放置时自动对齐。

@demo Button/Sizes

## 图标

通过 `icon` 属性可在按钮中添加图标，默认位于文字左侧，设置 `icon-placement="right"` 可移至文字右侧。

不填写默认插槽文字时，按钮会自动渲染为方形图标按钮。此时必须提供 `label` 属性，组件会同时将其输出为 `aria-label` 与 `title`。

@demo Button/Icons

## 状态

支持禁用、加载中与链接形态：

- **加载中（`loading`）**：隐藏按钮文字并在中央展示圆弧加载动效，同时设置 `aria-busy="true"`。
- **链接形态**：传入 `href` 时渲染为 `<a>` 元素；当链接按钮处于禁用状态时，组件会自动移除 `href` 并添加 `aria-disabled="true"`。

@demo Button/States

## 按钮组

`AkButtonGroup` 是用于将多个按钮紧密排成一行的布局容器：相邻按钮的边框自动合并，在组上设置 `size` 即可统一内部所有按钮的尺寸。

如需「多选一」的分段切换控件，请使用[单选按钮组](/components/radio)（`AkRadioGroup` + `AkRadioButton`）；精英阶段切换请使用专用的[阶段选择器](/arknights/phase-tabs)，不要用普通按钮组代替。

@demo Button/Group

## Vue API

### AkButton

<PropsTable of="AkButton" />

### AkButtonGroup

<PropsTable of="AkButtonGroup" />

## CSS 实现

在模板或 Lua 模块中，直接为 `<button>` 或 `<a>` 添加 `.ak-btn` 及对应的变体、尺寸修饰类即可：

```html
<button type="button" class="ak-btn ak-btn--primary">开始行动</button>
<a href="/w/陈" class="ak-btn ak-btn--outline">查看详情</a>
```

对于由 Widget 直接输出、未加类名的原生 `<button>`，皮肤会自动为其兜底应用与 `.ak-btn` 一致的 36px 默认外观。

<CssClasses :files="['components/button.css']" />
