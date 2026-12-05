---
title: 剧情对话 Dialogue
component: dialogue
---

剧情对话组件用于在剧情记录页面排版角色台词，底层渲染为两列布局的定义列表 `<dl>`：左侧是右对齐的主色粗体说话人名称，右侧是对应的台词正文。

在 Vue 中使用时，将多条 `AkDialogueLine` 放入 `AkDialogue` 容器即可。通过 `speaker` 指定说话人；如果不传 `speaker` 且未提供 `#speaker` 插槽，该行会自动识别为旁白，在左列显示「旁白」字样，并将整行样式切换为灰色斜体。

## 对话与旁白

@demo Dialogue/Basic

## 分段与剧透遮挡

需要划分剧情场景或小节时，直接在多个 `AkDialogue` 之间插入普通小标题即可。遇到需要隐藏的剧透内容或未知身份，可以搭配[档案](/arknights/dossier)中的 `AkRedacted` 涂黑组件使用，台词正文与 `#speaker` 说话人插槽内均支持嵌套。

@demo Dialogue/Segments

## Vue API

### AkDialogue

对话列表容器，仅提供默认插槽，用于放置若干 `AkDialogueLine`。

### AkDialogueLine

<PropsTable of="AkDialogueLine" />

## CSS 实现

纯 HTML 或模板写法中，外层使用 `<dl class="ak-dialogue">`，内部交替放置 `<dt>`（说话人）和 `<dd>`（台词）；旁白行同时给 `<dt>` 和 `<dd>` 添加 `.narrator` 类。

与[键值表](/arknights/kv)相同，样式表显式将 `<dt>` 的外边距归零，避免 MediaWiki 正文的 `.mw-parser-output dt` 规则带入顶部间距而导致说话人位置比台词低 8px。

<CssClasses :files="['arknights/dialogue.css']" />
