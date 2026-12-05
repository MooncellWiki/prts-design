---
title: 时间线 Timeline
component: timeline
---

时间线通过左侧 2px 竖线与菱形节点按顺序呈现时间事件，适用于版本更新记录、活动排期与剧情节点。空心菱形表示普通或未发生节点，主色实心菱形表示已完成（`done`）或当前节点（`active`）；时间采用小号 Bender 字体排在标题上方。菱形属于系统的源石母题之一，详见[设计理念 · 菱形：源石母题](/foundations/principles#菱形-源石母题)。

## 基本用法

在 `AkTimeline` 中放入若干 `AkTimelineItem`，分别通过 `time`、`title` 与 `content` 提供时间、标题和正文说明，并通过 `status` 控制节点状态。

@demo Timeline/Basic

## 标题与内容插槽

当标题内需要包含标签或链接时，可使用 `#header` 插槽；正文说明也可以直接写在默认插槽中，用来替代 `content` 属性。

@demo Timeline/Slots

## Vue API

### AkTimeline

时间线容器组件，仅包含默认插槽（用于包裹若干 `AkTimelineItem`），输出 `<ul class="ak-timeline">`。

### AkTimelineItem

<PropsTable of="AkTimelineItem" />

## CSS 实现

纯 HTML 或模板中可直接使用 `<ul class="ak-timeline">`，为已完成节点加 `.is-done`，当前节点加 `.is-active`。即使直接写在 Wiki 正文（`.mw-parser-output`）中，也无需额外套用 `ak-not-prose`：时间线样式已专门清除正文列表的缩进、段距与默认项目符号，菱形节点不受影响，而说明文字中的链接仍会正常呈现为正文链接。

```html demo
<ul class="ak-timeline">
  <li class="is-done"><span class="ak-timeline__date">2019.04.30</span><div class="ak-timeline__title">公开测试开启</div><div class="ak-timeline__desc">明日方舟正式上线，见<a href="#">版本记录</a>。</div></li>
  <li class="is-active"><span class="ak-timeline__date">2026.08.01</span><div class="ak-timeline__title">2.7.61 版本</div><div class="ak-timeline__desc">当前数据版本。</div></li>
  <li><span class="ak-timeline__date">TBA</span><div class="ak-timeline__title">下一版本</div></li>
</ul>
```

<CssClasses :files="['components/timeline.css']" />
