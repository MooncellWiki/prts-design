---
title: 轻提示 Toast
component: toast
---

轻提示用于在用户执行操作后，在视口右下角弹出一句简短反馈（例如「页面已加入监视列表」「保存失败：会话过期」），几秒后随底部 2px 进度条走完自动消失。外观采用卡片底色、左侧 4px 状态色条与浮层投影，从下方滑入，多条提示由下往上依次堆叠。

它与[消息 Message](/components/message)同属一个视觉家族：Message 留在页面文档流中，而 Toast 是会自动关闭的浮层。

::: warning 适用边界
轻提示**只用于展示轻量、即使错过也不会影响后续操作的反馈**。如果是需要读者进一步处理的错误（如表单校验失败、权限不足），请使用[消息 Message](/components/message)或对话框。
:::

## 基本用法

在应用或小工具的最外层包裹一个 `AkToastProvider`，内部的任意子组件即可调用 `useToast()` 弹出轻提示：

```vue
<!-- App.vue -->
<AkToastProvider>
  <RouterView />
</AkToastProvider>
```

```ts
// 任意子组件
import { useToast } from "@mooncellwiki/prts-design-vue";

const toast = useToast();
toast.success("页面已加入监视列表", { title: "完成" });
toast.error("保存失败：会话过期");
```

除了快捷方法 `info`（主色）、`success`、`warning` 与 `error`（红色，对应 `.ak-toast--danger`）外，也可以调用 `create(内容, { variant })`。每个创建方法都会返回 `{ destroy() }` 句柄用于手动关闭单条提示；调用 `destroyAll()` 可关闭当前全部提示。

@demo Toast/Variants

## 配置选项

- **单条选项**：可单独指定标题行 `title`、停留毫秒数 `duration`（设为 `0` 时常驻不自动关闭）、关闭按钮开关 `closable` 以及关闭回调 `onClose`。正文内容除字符串外，也可以传入返回 VNode 的函数以渲染链接或加粗文字。
- **全局默认与数量上限**：未在单条中指定的选项会自动继承 `AkToastProvider` 的 `duration`（默认 5000 毫秒）与 `closable`（默认开启）。在 `AkToastProvider` 上设置 `max` 可以限制同时展示的最多条数，超出时会自动关闭最早的一条。
- **通过模板 ref 调用**：除 `useToast()` 外，也可以获取 `AkToastProvider` 的组件 `ref` 直接调用同一套方法。

@demo Toast/Options

## 可访问性

- 提示栈容器采用 `role="region"`（默认无障碍名称为「通知」，可通过 `label` 修改）与 `aria-live="polite"` 并常驻页面，新弹出的提示会被屏幕阅读器礼貌播报，不打断当前朗读。
- **悬停或聚焦时暂停倒计时**：当鼠标移入或键盘聚焦到某条提示时，其倒计时与底部进度条会同步暂停（由 `keep-alive-on-hover` 控制，默认开启），移开后继续走完，为阅读速度较慢的读者留出时间（符合 WCAG 2.2.1）。
- 常驻提示（`duration: 0`）请务必保留关闭按钮（✕）。

## Vue API

<PropsTable of="AkToastProvider" />

`useToast()` 返回 `ToastApi` 对象，包含 `create`、`info`、`success`、`warning`、`error`（签名均为 `(内容, 选项?) => { destroy }`）以及 `destroyAll()`。相关类型 `ToastApi`、`ToastOptions`、`ToastVariant` 均从 `@mooncellwiki/prts-design-vue` 导出。

## CSS 实现

在不使用 Vue 的页面中，Gadget 可以将以下结构动态插入右下角固定容器 `.ak-toasts` 中。关闭按钮直接复用消息组件的 `.ak-message__close`；底部进度条时长读取 CSS 私有变量 `--_dur`（默认 `5s`），添加 `.is-paused` 可暂停进度条动画：

```html
<div class="ak-toasts" role="region" aria-label="通知" aria-live="polite">
  <div class="ak-toast ak-toast--success" style="--_dur: 5s">
    <div class="ak-toast__body">
      <div class="ak-toast__title">完成</div>
      <div>页面已加入监视列表</div>
    </div>
    <button type="button" class="ak-message__close" aria-label="关闭">✕</button>
    <i class="ak-toast__progress"></i>
  </div>
</div>
```

<CssClasses :files="['components/toast.css']" />
