---
title: 阵营 Camp
component: camp
---

阵营组件用于展示干员所属势力的徽标与名称，常见于干员信息栏键值表的「阵营」一栏。

势力徽标直接使用游戏 `spritepack/ui_camp_logo` 中的白色线稿素材。在浅色主题下，样式表会通过 `--ak-glyph-filter` CSS 变量自动将其反色为深色，因此同一张白色素材图片即可同时适配明暗双主题，详见[方舟装饰元素 · 白色线稿图标](/foundations/decoration#白色线稿图标)。

## 徽标与名称

默认模式下，徽标高度为 28px，势力名称紧跟在徽标右侧，字重与正文保持一致。

@demo Camp/Basic

## 深底方块与大号样式

- **深底方块（`variant="box"`）**：给徽标与名称加上固定的深色背景框，徽标保持纯白原色，不随主题切换反色，在明暗双主题下呈现完全一致的外观。
- **大号尺寸（`size="lg"`）**：将徽标高度放大至 48px。
- **仅显示徽标（`logo-only`）**：隐藏右侧文字，同时将 `name` 写入图片的 `alt` 属性和悬停提示中，确保不丢失语义信息。

@demo Camp/Variants

## Vue API

<PropsTable of="AkCamp" />

## CSS 实现

在纯 HTML 或模板中使用时，用 `.ak-camp` 包裹势力徽标 `<img>` 与势力名称文本。默认情况下 `.ak-camp > img` 会自动根据主题反色；追加 `.ak-camp--lg` 可放大徽标至 48px，追加 `.ak-camp--box` 则切换为深底白字样式并关闭反色滤镜。如需加粗势力名称，可将文字包裹在 `.ak-camp__name` 中。

<CssClasses :files="['arknights/camp.css']" />
