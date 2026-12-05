---
title: 职业 / 分支 Profession
component: profession
---

用于展示《明日方舟》八大职业及各职业分支的游戏原图图标，素材来源于游戏解包图集 `profession_large_hub` 与 `ui_sub_profession_icon_hub`。原图均为白色线稿：在深色主题下直接原样显示，在浅色主题下通过 CSS 变量 `--ak-glyph-filter` 自动反相为黑色，无需准备两套图片资源。图片地址由调用方传入，线稿反相机制详见[装饰 · 白色线稿图标](/foundations/decoration#白色线稿图标)。

## 八大职业

传入 `name` 后，组件会将其作为图标的 `alt` 文本，并默认用作悬停提示。你可以通过 `tip` 自定义提示内容，或设 `tip=false` 关闭提示。如果不传 `name`，组件会将其视为纯装饰图标，适合旁边已经写明职业名称的场景。

@demo Profession/Professions

## 尺寸与外观

`AkProfession` 提供四档尺寸：`sm` 为 22px，默认为 32px，`lg` 为 48px，`xl` 为 72px，图标主体占容器边长的 82%。

外观提供两种修饰项：`box` 会为图标加上固定的深色底块并保持白色图形，在明暗双主题下与游戏内效果一致；`outline` 会为容器添加 1px 描边。

@demo Profession/Variants

## 分支与图文标签

`AkProfessionLabel`（对应样式类 `.ak-prof-label`）用于将图标、中文名与英文小字组合在一起。英文名通过 `en` 传入，使用 Bender 字体显示；传入 `href` 可将名称变为链接。干员页面「特性」一栏中的分支格正是采用该组件。

传入 `src` 时，`AkProfessionLabel` 默认按分支图标渲染（即 `<AkProfession branch>`，对应 `.ak-subprof`，容器 26px 见方、图标占比 90%）。如果希望换成职业图标或其他自定义内容，可通过 `#icon` 插槽覆盖。如果在表格中只需要单独放一枚分支图标，直接使用 `<AkProfession branch>` 即可。

@demo Profession/Branch

## 职业色

系统为八大职业各提供了一组低饱和度配色，用于图表区分或筛选高亮。这套配色源自社区常用习惯，并非游戏官方色值。

在任意容器上添加 `data-prof` 属性，子元素即可直接引用变量 `--ak-p`，也可以在样式中直接使用 `--ak-prof-<职业>`。支持的取值包括：`pioneer`（先锋）、`warrior`（近卫）、`tank`（重装）、`sniper`（狙击）、`caster`（术师）、`medic`（医疗）、`support`（辅助）和 `special`（特种）。

```html demo
<div class="ak-flex ak-wrap ak-gap-2">
  <span data-prof="pioneer" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">先锋</span>
  <span data-prof="warrior" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">近卫</span>
  <span data-prof="tank" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">重装</span>
  <span data-prof="sniper" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">狙击</span>
  <span data-prof="caster" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">术师</span>
  <span data-prof="medic" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">医疗</span>
  <span data-prof="support" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">辅助</span>
  <span data-prof="special" class="ak-tag" style="background: var(--ak-p); color: #1d1f20">特种</span>
</div>
```

## Vue API

### AkProfession

<PropsTable of="AkProfession" />

### AkProfessionLabel

<PropsTable of="AkProfessionLabel" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，职业图标使用 `.ak-prof` 包裹 `<img>`，可组合 `.ak-prof--sm` / `--lg` / `--xl` 切换尺寸，以及 `.ak-prof--box`、`.ak-prof--outline` 切换深色底块或描边；分支图标使用 `.ak-subprof`。图文标签使用 `.ak-prof-label`，其中的英文副标题放入 `.ak-en` 元素。游戏原图的路径约定见[图标 · 游戏图标](/foundations/icons#游戏图标)。

<CssClasses :files="['arknights/profession.css']" />
