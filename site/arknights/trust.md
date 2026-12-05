---
title: 信赖 Trust
component: trust
---

用于展示干员的信赖值读数，由游戏内的信赖图标与 Bender 粗体百分比数字组成。图标取自 prts.wiki 现网原图 `文件:图标_信赖.png`，为白色线稿图形，在浅色主题下会自动反相为黑色（详见[装饰 · 白色线稿图标](/foundations/decoration#白色线稿图标)）。

## 信赖值

@demo Trust/Values

::: tip 站外页面与独立 CSS 包的图标配置
在 PRTS 皮肤环境中，`base/skin-assets.css` 会自动配置信赖图标的路径与反相滤镜。如果仅加载独立组件层样式（例如站外页面或 npm 包中的 `standalone.css`），由于缺少皮肤素材接口，`.ak-trust` 只会显示数字，既不绘制替代图形也不留空白占位。

如果需要在站外页面中显示这枚图标，在 `:root` 上声明以下 CSS 变量即可：

- `--ak-trust-icon`：指向 `media.prts.wiki` 上信赖图标的绝对地址；
- `--ak-trust-content: ""`：启用 `::before` 伪元素以渲染图标；
- `--ak-trust-filter: var(--ak-glyph-filter)`：让白色线稿在浅色主题下自动反相。
:::

## 可访问性

信赖图标通过 `::before` 伪元素绘制，屏幕阅读器无法直接朗读。`AkTrust` 会在数字前补充一段仅供读屏识别的 `.ak-sr-only` 文本「信赖」。你可以通过 `label` 修改前缀文案；如果上下文（例如表格列头）已经写明了「信赖」，将 `label` 设为空字符串 `""` 即可避免重复播报。

## Vue API

<PropsTable of="AkTrust" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，只需给百分比数字加上 `.ak-trust` 类即可。当组件放入数据表格单元格中时，数字会自动回落为正文字体以保证纵向对齐，详见[技能全等级表 · 表格里的数字](/arknights/skill-sheet#表格里的数字)。

<CssClasses :files="['arknights/trust.css']" />
