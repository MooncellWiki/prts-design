---
title: 对话框 Dialog
component: dialog
---

用于打断当前操作、要求用户明确回应的模态窗口，适合精英化确认、删除确认、引用格式查看等场景。窗口采用直角、1px 边框与投影设计：标题栏左侧带有 4px 主色条与细底线，底栏使用 `--ak-bg-surface-2` 背景并右对齐操作按钮，背景遮罩使用 `--ak-bg-overlay` 叠加 2px 模糊。

::: tip 谨慎使用弹窗
在决定弹出对话框之前，先评估能否就地完成交互——例如用「撤销」代替二次确认，或用行内展开代替弹窗展示详情。
:::

## 确认对话框

通过 `v-model` 控制对话框打开或关闭，`title` 设置标题文案。传入 `positive-text` 和 `negative-text` 后，底栏会自动生成确认按钮（采用高对比度黑白反转样式，源自游戏内 `btn_on`）和取消按钮；点击后分别触发 `positive-click` 和 `negative-click` 事件并关闭对话框。

@demo Dialog/Basic

## 尺寸、自定义底栏与关闭控制

- **尺寸档位**：`size` 支持 `sm`（420px）、`md`（640px，默认）、`lg`（900px）与 `full`（占满 96vw × 92vh）。
- **自定义区域**：通过 `#header` 与 `#footer` 插槽可完全替换默认标题栏与底栏按钮。
- **强制确认**：对于不可逆的危险操作，可关闭遮罩点击与 `Esc` 快捷键（`:mask-closable="false"`、`:close-on-esc="false"`）并隐藏右上角关闭按钮（`:closable="false"`），要求用户明确点击操作按钮；危险确认按钮建议搭配 `stripes` 警示斜纹。

@demo Dialog/Options

## 无障碍

组件基于原生 `<dialog>` 与 `showModal()` 实现，由浏览器直接承担大部分模态行为：

- **焦点管理**：打开时焦点自动进入对话框内的第一个可聚焦元素（通常是右上角关闭按钮），背后的页面整体变为 `inert`，按 `Tab` 仅在对话框内循环（循环到末尾时会先经过浏览器地址栏再回到框内，这是原生 `<dialog>` 的标准行为）。关闭或组件卸载时，`AkDialog` 会将焦点自动还给打开前触发它的元素。
- **键盘与遮罩关闭**：默认支持按 `Esc`（受 `close-on-esc` 控制）和点击遮罩区域（受 `mask-closable` 控制）关闭对话框；从框内拖选文字到框外松开鼠标不会误触发关闭。
- **可访问名称**：传入 `title` 时自动通过 `aria-labelledby` 关联标题；不带标题栏时请通过 `label` 指定 `aria-label`。
- **嵌套浮层兼容**：在对话框内打开的提示框或下拉菜单按 `Esc` 时只会收起自身，不会连同对话框一起关闭。
- **页面滚动锁定**：原生的 `showModal()` 不会阻止背景页面滚动，因此 `AkDialog` 在打开时会自动锁定页面滚动（对话框正文区域仍可正常内滚）；多层对话框叠加时，直到最后一层关闭才会恢复页面滚动。

::: details 实现细节：滚动锁与旧版浏览器兼容
**滚动锁机制**：在 prts.wiki 中，`AkDialog` 会复用皮肤提供的全局滚动锁（`window.akdsScrollLock`，与手机端侧栏抽屉共用，详见[响应式 · 滚动锁](/chrome/responsive#滚动锁)）；在站外项目中则自动为 `<html>` 添加 `overflow: hidden`，并在存在实体滚动条时配合 `scrollbar-gutter: stable` 防止页面左右抖动。

**旧版浏览器回退**：原生 `showModal()` 需要 Chrome 37+、Safari 15.4+、Firefox 98+。在更早的浏览器（如 `prts-widgets` 兼容目标覆盖的 Safari 12、Firefox 70）中，`AkDialog` 会自动切换为回退模式：在 `<dialog>` 前插入 `.ak-dialog-backdrop` 遮罩层并设置 `open` 属性，居中显示、滚动锁定、`Esc` / 遮罩关闭、焦点循环与关闭后归还焦点均保持一致。仅有的差异在于背景页面并非原生 `inert`（焦点跑出时由脚本拉回），且缺少浏览器 top layer 层级，多层叠加时需按 DOM 顺序将后打开的对话框排在后面。
:::

## Vue API

<PropsTable of="AkDialog" />

## CSS 实现

在模板或 Gadget 中，按 `.ak-dialog` 内部结构输出 `<dialog>` 元素，并通过 `dialog.showModal()` 打开：

```html
<dialog class="ak-dialog ak-dialog--sm" id="demo-dialog">
  <div class="ak-dialog__head">
    <h2 class="ak-dialog__title">确认操作</h2>
    <button type="button" class="ak-btn ak-btn--ghost ak-btn--icon" data-dialog-close aria-label="关闭">✕</button>
  </div>
  <div class="ak-dialog__body">
    对话框正文内容。
  </div>
  <div class="ak-dialog__foot">
    <button type="button" class="ak-btn" data-dialog-close>取消</button>
    <button type="button" class="ak-btn ak-btn--contrast">确认</button>
  </div>
</dialog>
```

使用纯 HTML / 脚本驱动时请注意以下几点：

- **快捷属性**：在皮肤与文档预览站中，可以直接使用 `data-dialog-open="#id"` 和 `data-dialog-close` 控制开关，皮肤会自动处理 `showModal()` 与页面滚动锁。
- **手动调用滚动锁**：若自行调用 `dialog.showModal()`，请在打开时执行 `window.akdsScrollLock(dialog, true)`，在 `close` 事件中执行 `window.akdsScrollLock(dialog, false)`。
- **旧版浏览器样式回退**：在不支持 `showModal()` 的环境中，在 `<dialog>` 紧前方插入 `<div class="ak-dialog-backdrop"></div>` 并为 `<dialog>` 添加 `open` 属性，即可复用同一套居中与遮罩样式（键盘与焦点管理需由脚本自行处理）。
- **抽屉与遮罩**：`dialog.css` 中同时包含侧边抽屉（`.ak-drawer--left` / `.ak-drawer--right`，通过切换 `.is-open` 滑入）和全屏遮罩（`.ak-overlay`），目前供皮肤移动端侧栏使用，暂未提供对应 Vue 组件。

<CssClasses :files="['components/dialog.css']" />
