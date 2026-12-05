---
title: 档案 Dossier
component: dossier
---

档案组件对应现网 <code v-pre>{{人员档案}}</code> 模板中的单段档案条目，由标题栏与正文两部分构成。标题栏包含中文标题、可选的英文副标以及紧跟在标题后的解锁条件；正文内的 `<p>` 默认启用 `white-space: pre-line`，可以直接保留游戏原始文本里的 `\n` 换行符，无需手动拆分成多个段落标签。

## 档案条目与涂黑文本

遇到「不予公开」或剧透内容时，可以使用 `AkRedacted`（纯 CSS 类名为 `.ak-redacted`）将文字涂黑遮挡。

- **纯 CSS 用法**：鼠标悬停在涂黑区域上时显示文字。
- **Vue 组件 `AkRedacted`**：除了悬停显示外，还支持键盘聚焦显影，以及点击或按 `Enter` / `Space` 切换常显状态，并可通过 `v-model` 同步开关状态，方便触屏和键盘用户阅读。该组件同样适用于[剧情对话](/arknights/dialogue)。

@demo Dossier/Basic

## 未解锁状态

给档案卡片加上 `locked` 后，正文区域会模糊显示且禁止选中，并覆盖斜纹遮罩与带锁图标的解锁条件；传入的 `unlock` 文字会同时出现在标题栏与遮罩中央。被遮挡的文本仍保留在 DOM 中，不影响浏览器的页内查找。

@demo Dossier/Locked

## 干员人员档案

干员页面完整的 9 段档案与现网保持一致：统一收进一块默认收起的折叠面板中，展开后将 9 个 `AkDossier` 首尾相接依次排列。

::: tip 保留游戏原文与精简标题
- **直接保留原文**：即使是「基础档案」和「综合体检测试」这类带有「【代号】陈」「【物理强度】优良」格式的内容，也建议原样放进 `<p>`，不要手动拆成键值表或属性面板。一旦拆成结构化字段，就需要逐个干员单独维护，原文稍有增行或符号变动就容易对不上。
- **成组标题只写中文**：9 段档案成组出现时，解锁条件紧跟在标题之后，标题本身只写中文、不加 `en` 英文副标，详见[字体与排版 · 双语标题与拉丁装饰字](/foundations/typography#双语标题与拉丁装饰字)。
:::

@demo Dossier/Files

## Vue API

### AkDossier

<PropsTable of="AkDossier" />

### AkRedacted

<PropsTable of="AkRedacted" />

## CSS 实现

纯 HTML 或模板中，外层容器使用 `.ak-dossier`，内部先放置标题栏 `.ak-dossier__title`（可按需嵌套 `.ak-en` 英文副标与 `.ak-dossier__unlock` 解锁条件），随后直接放置正文 `<p>` 段落。需要展示未解锁遮罩时，给外层容器同时加上 `.is-locked` 类与 `data-unlock="解锁条件"` 属性；涂黑文本直接使用 `<span class="ak-redacted">` 包裹即可。

<CssClasses :files="['arknights/dossier.css']" />
