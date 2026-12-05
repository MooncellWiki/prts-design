---
title: 回到顶部 FAB
component: fab
---

位于右下角的 44px 反色方形悬浮按钮，悬停时切换为主色。页面向下滚动超过一屏后自动淡入显示，点击即可平滑返回顶部。

::: tip 整页回到顶部由皮肤自动提供
prts.wiki 页面右下角的整页回到顶部按钮已由皮肤骨架直接输出（`button.ak-fab`，滚动超过 600px 时由 `skin.js` 添加 `.is-visible`），模板和小工具无需重复放置。

该按钮仅在侧栏可见的宽屏（≥ 1120px）下显示；在更窄的视口下，侧栏收起为抽屉，右侧已有同款目录按钮（`.ak-toc-btn`，见[目录](/chrome/toc)），「回到顶部」改由目录浮层首项承担，避免角落叠加两枚悬浮按钮。在 1120–1400px 宽度下打开目录浮层时，它也会自动让位隐藏。
:::

## 外观与显示控制

Vue 组件名为 `AkBackTop`，可通过 `v-model` 控制显隐状态。将 `:visibility-height="false"` 设为关闭后，组件不再监听滚动位置，显隐完全由 `v-model` 决定。

@demo Fab/Basic

## 滚动容器内的回到顶部

`AkBackTop` 主要面向页面内部自带滚动条的局部区域（如长列表、搜索结果面板）：

- 设置 `position="absolute"` 让按钮固定在最近定位祖先容器的右下角，且不受视口小于 1120px 自动收起的影响。
- 通过 `listen-to` 指定需要监听的滚动容器（DOM 元素或 CSS 选择器），当容器滚动超过 `visibility-height`（默认 600px，与皮肤一致）时显示按钮，点击后将**该容器**平滑滚回顶部。
- 请务必将 `AkBackTop` 放在滚动容器**外部**（两者同处于一个 `position: relative` 的父容器中），否则按钮会跟随内部内容一起滚走。

@demo Fab/Scroll

## 无障碍

- 因为按钮只有图标，必须具备可读名称：`label`（默认「回到顶部」）会同时输出为 `aria-label` 与 `title`。
- 隐藏状态下（`opacity: 0`）会自动附加 `inert` 属性，使其不可点击、不进入 `Tab` 顺序，也不会被屏幕阅读器误读。
- 当用户在系统中开启「减少动态效果」时，点击后直接跳回顶部，不执行平滑滚动动画。

## Vue API

<PropsTable of="AkBackTop" />

## CSS 实现

皮肤输出的基础 HTML 结构如下（图标引用页面内的 SVG Sprite）：

```html
<button type="button" class="ak-fab" aria-label="回到顶部">
  <svg width="18" height="18" aria-hidden="true"><use href="#i-up"/></svg>
</button>
```

通过脚本在按钮上切换 `.is-visible` 即可控制淡入和淡出。需要限定在某个局部容器内显示时，叠加 `.ak-fab--absolute`（对应 Vue 版的 `position="absolute"`），按钮会贴靠在定位祖先的右下角且在任意视口宽度下均可见。

```html demo
<div class="ak-relative ak-border ak-bg-surface ak-p-4">
  <p class="ak-mb-0">右下角：<code>.ak-fab.ak-fab--absolute.is-visible</code></p>
  <p class="ak-mb-0 ak-fs-sm ak-fg-muted">整页那枚是 fixed，窄于 1120px 时被皮肤收起；</p>
  <p class="ak-mb-0 ak-fs-sm ak-fg-muted">这里用 absolute 看外观。</p>
  <button class="ak-fab ak-fab--absolute is-visible" aria-label="回到顶部"><svg width="18" height="18"><use href="#i-up"/></svg></button>
</div>
```

<CssClasses :files="['components/fab.css']" />
