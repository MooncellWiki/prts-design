---
title: 档案类卡片 Archive
component: archive
---

档案类卡片用于展示「干员密录」「悖论模拟」和「未获得时档案」等内容，用来替代现网里以 `Template:干员密录`、`Template:悖论模拟` 等实现的折叠 `wikitable`。它与[档案 Dossier](/arknights/dossier) 保持一致的视觉风格，并额外提供了面板头部与页脚区域：头部包含左侧青色强调条、眉题小标、标题以及紧跟在标题后的解锁条件，页脚用于放置阅读入口、关联关卡或奖励信息。

在 Vue 中使用时，通过 `title` 设置标题，在默认插槽中填写正文段落，并在 `#footer` 插槽中放置页脚内容。解锁条件如果是纯文本，可以直接传给 `unlock`；如果需要包含精英阶段图标、信赖度或关卡编号等富内容，则改用 `#unlock` 插槽。条件前方的引导标签默认显示为「解锁条件」，可以通过 `unlock-label` 修改，传入空字符串即可隐藏——例如密录或悖论模拟的解锁条件本身已由图标与数值组成，无需额外加前缀文字。

## 未获得时档案

@demo Archive/Intel

## 干员密录与悖论模拟

页脚通常用来放置阅读按钮、关联关卡和首次通关奖励。如果某项信息由「小标 + 内容」成对构成，建议用 `.ak-archive__group` 包裹这一组内容：窄屏下空间不足时，整组会一起换行，避免小标单独留在上一行。

页脚中的深底「阅读 / 播放」操作块由 `AkArchivePlay` 提供。传入 `href` 时它会渲染为链接，用于跳转到密录页面；不传 `href` 时则渲染为按钮，方便绑定点击事件。

@demo Archive/Record

## Vue API

### AkArchive

<PropsTable of="AkArchive" />

### AkArchivePlay

<PropsTable of="AkArchivePlay" />

## CSS 实现

在纯 HTML 或 Wiki 模板中使用时，最外层容器为 `.ak-archive`，内部依次放置三部分结构：

- **卡片头部 `.ak-archive__head`**：按顺序放入可选的眉题 `.ak-archive__kicker`、标题 `.ak-archive__title` 以及解锁条件 `.ak-archive__req`。
- **卡片正文 `.ak-archive__body`**：内部的 `<p>` 标签自带 `white-space: pre-line`，可直接保留游戏原文中的换行。
- **可选页脚 `.ak-archive__foot`**：成对的标签与内容放进 `.ak-archive__group`；阅读或播放入口使用 `.ak-archive__play`，链接和按钮标签均可直接套用。

<CssClasses :files="['arknights/archive.css']" />
