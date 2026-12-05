---
title: 标签 Tag
component: tag
---

标签用于标记分类、属性、状态或版本提示。如果只需要展示轻量计数，请使用[徽标 Badge](/components/badge)；如果需要可点击开关的筛选条件，请使用[芯片 Chip](/components/chip)。

## 变体

状态色标签（`info`、`success`、`warning`、`danger`）采用「浅底配深色文字」的风格，在深浅两套主题下都保持清晰可读。

实底高亮变体只保留强调青 `accent`、次强调黄 `yellow`、黑白反色 `inverse`，以及两枚红色变体：用于 NEW 角标的 `new` 与用于 BREAKING 重大提醒的 `danger-solid`。**红色仅用于表达危险状态、NEW 与 BREAKING**，请勿挪作普通装饰色。

@demo Tag/Variants

## 尺寸、标签字、圆点与可移除

- **尺寸**：支持 `sm`、`md`（默认）与 `lg` 三档高度。
- **大写标签字**：设置 `caps` 会切换为 Bender 大写加字距样式，适合版本号、状态码这类简短拉丁词。
- **圆点与可移除**：设置 `dot` 可在文字前显示一枚状态色小方点；设置 `removable` 会显示移除按钮，点击触发 `remove` 事件，按钮的无障碍名称自动设为「移除 + 标签文字」。
- **标签组**：多个标签并排时，统一放入 `.ak-tags` 容器中即可自动换行并保持 6px 间距。

@demo Tag/Details

## Vue API

<PropsTable of="AkTag" />

## CSS 实现

纯 HTML 或模板中，将 `.ak-tag` 配合变体与尺寸修饰类放入 `.ak-tags` 容器即可；需要大写标签字时添加 `.ak-tag--label`：

```html
<div class="ak-tags">
  <span class="ak-tag ak-tag--info"><i class="ak-tag__dot"></i>已实装</span>
  <span class="ak-tag ak-tag--new">NEW</span>
  <span class="ak-tag ak-tag--outline ak-tag--label">v2.7.61</span>
</div>
```

<CssClasses :files="['components/tag.css']" />
