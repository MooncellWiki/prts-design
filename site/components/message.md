---
title: 消息 Message
component: message
---

消息组件用于向读者展示界面或系统层面的反馈信息，例如数据版本说明、同步完成提示、未实装内容提醒，或不可撤销的操作警告。外观上采用左侧 4px 状态色条搭配同色系浅底，标题文字同步使用对应的状态色。

它与另外两个提示类组件的分工如下：

- **[轻提示 Toast](/components/toast)**：同一视觉家族的浮层版本，会在几秒后自动消失；而 Message 会留在页面文档流中。
- **[正文提示框 Cbox](/components/cbox)**：由编辑写在百科正文中的内容提示（对应现网的 `Template:Cbox2`）；而 Message 属于界面提示，适合横幅公告、操作结果与可关闭通知。

## 变体

通过 `variant` 指定消息等级，可选值包括 `info`（默认）、`success`、`warning`、`danger`、`neutral` 与 `accent`。传入 `title` 可显示加粗标题行；左侧图标会根据等级自动匹配，也可以通过 `icon` 替换或通过 `show-icon` 关闭。需要强调危险警告时，可以叠加 `stripes` 显示斜纹背景。

@demo Message/Variants

## 可关闭

设置 `closable` 后，右侧会出现关闭按钮（✕），点击后会触发 `close` 事件并隐藏自身。未绑定 `v-model` 时，关闭后组件将不再显示；绑定 `v-model` 后，父组件可以控制其重新打开。如果标题内需要放置链接或其他富文本内容，可使用 `#header` 插槽。

@demo Message/Closable

## 横幅

设置 `banner` 会切换为顶边 3px 色条且文字居中的样式，适合作为站点公告或页顶通知；危险等级的横幅同样可以配合 `stripes` 使用。

@demo Message/Banner

## 可访问性

- `warning` 与 `danger` 会输出 `role="alert"`，其余变体输出 `role="status"`。当消息在交互后动态插入页面时，屏幕阅读器会自动播报，前者立即打断播报，后者等待当前朗读完成后再播报；页面初始加载时已存在的消息不会重复触发播报。
- 左侧图标仅作为视觉装饰（带有 `aria-hidden="true"`），消息级别必须由文字明确表达，不能仅靠图标或颜色区分「成功」与「失败」。
- 关闭按钮的无障碍名称为「关闭」，且在样式中显式补全了键盘焦点环（`:focus-visible`），方便键盘用户定位。

## Vue API

<PropsTable of="AkMessage" />

## CSS 实现

在模板或纯 HTML 中，为容器添加 `.ak-message` 及对应的变体类名（如 `.ak-message--success`、`.ak-message--banner`、`.ak-message--stripes`），内部依次放入图标、主体区域和可选的关闭按钮即可：

```html
<div class="ak-message ak-message--warning" role="alert">
  <svg class="ak-message__icon" aria-hidden="true"><use href="#i-alert" /></svg>
  <div class="ak-message__body">
    <div class="ak-message__title">未实装内容</div>
    <p>本页包含尚未在当前服务器实装的数据。</p>
  </div>
  <button type="button" class="ak-message__close" aria-label="关闭">✕</button>
</div>
```

<CssClasses :files="['components/message.css']" />
