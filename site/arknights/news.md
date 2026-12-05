---
title: 新闻横幅 News
component: news
---

新闻横幅还原了游戏主界面的「Breaking News」公告条：左侧是严格直角的红色标识块，右侧是黑白反色底条上的单行正文。正文支持嵌套链接与加粗文本，超出容器宽度时会自动以省略号截断。

::: tip 仅用于单条重要公告
新闻横幅天生只适合呈现**一条**精炼的公告。如果同一时间有多条活动需要并列展示（例如首页的「进行中的网页活动」），请改用常规列表逐条分行排列，不要把多条信息硬塞进同一条横幅里滚动播放。
:::

## 基础用法

左侧红块内的默认文案为 `Breaking News`，可以通过 `title` 属性或 `#title` 插槽自定义。

@demo News/Basic

## Vue API

<PropsTable of="AkNews" />

## CSS 实现

在纯 HTML 或模板中使用时，最外层容器为 `.ak-news`，内部依次放置红块标签 `.ak-news__label` 与正文区域 `.ak-news__text`。正文区域保持普通行内排版流，直接在其中书写文字、`<a>` 或 `<b>` 即可正常触发单行省略号截断。

<CssClasses :files="['arknights/news.css']" />
