---
title: 活动 Event
component: event
---

本页包含活动卡片（`AkEvent`）与倒计时（`AkCountdown`）两个配套组件。

活动卡片自上而下依次展示 21:9 横幅封面、强调色类型行、活动标题、起止时间，底部默认插槽可按需放置倒计时或操作按钮。倒计时由若干中性灰底方块组成，每块包含一个数字和对应的英文单位；与[等级 Level](/arknights/level) 的灰块样式同理，倒计时属于静态读数而非可点击按钮，因此不采用黑白反色，以免看起来像一排按钮或喧宾夺主地压过活动标题。

## 活动卡片

可以通过 `status` 标记活动进度：`status="live"` 会在类型行前添加闪烁的红点表示进行中，`status="ended"` 会将类型行转为灰色表示已结束。横幅图片地址通过 `cover` 传入，组件会按 21:9 比例自动裁切铺满；不传 `cover` 时不渲染横幅，也可以通过 `#cover` 插槽自行传入横幅元素。倒计时和按钮直接放在默认插槽内即可。

@demo Event/Cards

## 倒计时

`AkCountdown` 支持两种计时模式：

- **按截止时间计时（`until`）**：传入 ISO 时间字符串、时间戳或 `Date` 对象，组件会根据当前时间实时计算剩余时长，适合活动、卡池和周常刷新等场景。
- **按剩余时长计时（`duration`）**：传入剩余毫秒数，从组件挂载时开始倒数；若同时传入了 `until`，则以 `until` 为准。

设置 `:active="false"` 可以暂停倒计时：在 `until` 模式下，画面读数会停住，恢复后会立刻跳回当前的实际剩余时间；在 `duration` 模式下，恢复后会从暂停的位置继续倒数。

读数展示规则与现网首页脚本保持一致：

- 剩余时间不足一天时，自动从「小时」开始显示（即使不足一小时也会保留 `00` 时），一直展示到 `precision` 指定的最小单位（默认精确到分，设为 `sec` 可精确到秒）。
- 通过 `parts` 可以限制最多显示的格数。例如首页轮播使用 `parts="2"`，大于一天时显示为「03 days 14 hrs」，不足一天时显示为「14 hrs 27 mins」。
- 当某一格数值为 `1` 时，单位会自动使用单数形式（`01 day`、`01 hr`、`01 min`）。
- 倒计时归零时会触发 `finish` 事件，随后整个倒计时自动隐藏。

@demo Event/Countdown

## 可访问性

- 倒计时容器声明了 `role="timer"`，隐含 `aria-live="off"`，每分钟刷新时不会打断屏幕阅读器的朗读。
- 视觉上的英文单位方块标记为 `aria-hidden="true"`，外层容器另行提供中文可读标签（如「剩余 3 天 14 小时 27 分」）。
- 定时器只在读数实际变化的时刻唤醒：精确到分钟时不会每秒触发重渲染，减少不必要的性能开销。

## Vue API

### AkEvent

<PropsTable of="AkEvent" />

### AkCountdown

<PropsTable of="AkCountdown" />

## CSS 实现

纯 HTML 或模板中，活动卡片的外层容器为 `.ak-event`（按状态追加 `.is-live` 或 `.is-ended`），顶部放置可选的 `.ak-event__banner` 图片，下方 `.ak-event__body` 中依次放置 `.ak-event__type`、`.ak-event__title`、`.ak-event__time` 及倒计时或按钮。

倒计时外层为 `.ak-countdown`，每一格是一个直接子元素 `<span>`，内部由 `<b>`（数字）和 `<small>`（单位）组成。

<CssClasses :files="['arknights/event.css']" />
