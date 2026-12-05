---
title: 头像 Avatar
component: avatar
---

带有 1px 边框的直角方形头像组件，图片自动裁切铺满整个容器。未提供图片或图片加载失败时，会自动显示居中文字（如缩写或「+9」），采用 Bender 粗体并根据头像尺寸自动缩放字号。

本组件为通用头像；干员列表行中带稀有度色条的专用头像请查看干员行组件。

## 尺寸、形状与状态

提供五档尺寸：`xs`（24px）、`sm`（32px）、默认（40px）、`lg`（56px）和 `xl`（80px）。

- **形状**：系统默认使用直角，仅在用户头像等确实需要圆形的场景下添加 `round`。
- **状态点**：设置 `status` 会在右下角显示一枚绿色在线状态点。状态点仅作视觉提示，具体状态含义请在头像旁的文字中说明。
- **加载回退**：当图片加载失败时，组件会自动回退显示默认插槽中的文字内容。

@demo Avatar/Sizes

## 头像组

`AkAvatarGroup` 用于将多枚头像横向叠放，后一枚头像向左覆盖前一枚 8px。

- 传入 `options`（`{ src, alt }[]`）可由组件自动渲染，配合 `max` 属性将超出数量的头像折叠为一枚「+N」占位头像。
- 也可以直接在默认插槽中手动放置多枚 `AkAvatar`。
- 在 `AkAvatarGroup` 上设置 `size`，即可统一控制组内所有头像的尺寸。

@demo Avatar/Group

## 无障碍

- 当头像旁边已经显示了对应人名时，将 `alt` 留空（默认行为），避免屏幕阅读器重复朗读。
- 当头像单独出现（如头像组、仅展示头像的作者栏）时，应为每枚头像填写人名作为 `alt`，并为 `AkAvatarGroup` 设置 `label`（例如「第一小队」）作为分组名称。

## Vue API

### AkAvatar

<PropsTable of="AkAvatar" />

### AkAvatarGroup

<PropsTable of="AkAvatarGroup" />

## CSS 实现

在模板或纯 HTML 中，使用 `.ak-avatar` 包裹图片或文字即可；添加尺寸修饰类（`.ak-avatar--xs` / `--sm` / `--lg` / `--xl`）或圆形修饰类 `.ak-avatar--round` 调整外观，叠加 `.ak-avatar-group` 即可形成头像组：

```html
<div class="ak-avatar-group" role="group" aria-label="第一小队">
  <span class="ak-avatar ak-avatar--sm"><img src="…" alt="陈"></span>
  <span class="ak-avatar ak-avatar--sm">
    <img src="…" alt="阿米娅">
    <span class="ak-avatar__status" aria-hidden="true"></span>
  </span>
  <span class="ak-avatar ak-avatar--sm">+3</span>
</div>
```

头像尺寸由内部 CSS 变量 `--_s` 控制，回退文字的字号会自动按 `--_s` 的 40% 计算。在页眉用户菜单或干员行等特殊位置需要非标准尺寸时，直接覆写 `--_s` 即可。

<CssClasses :files="['components/avatar.css']" />
