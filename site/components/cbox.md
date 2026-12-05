---
title: 正文提示框 Cbox
component: cbox
---

用于编辑直接写在 Wiki 正文中的提示块，例如「另见 xx 页面」「本节内容已删除，仅作存档」「剧透警告」等。

现网站内广泛使用的 `Template:Cbox2` 在新皮肤中统一换装为此组件：采用直角、1px 边框与无投影设计，左侧是随正文等高拉伸的图标栏（等级色 24% 淡底搭配贴顶对齐的同色线稿图标），右侧是正文内容区。

本组件与[消息横幅 Message](/components/message)分工明确：Message 用于系统或界面交互反馈（可关闭横幅，与 Toast 同族），而 Cbox 专用于正文中的编者说明。

## 提示等级

@demo Cbox/Levels

## 窄版

添加 `narrow` 属性可将提示框最大宽度限制为 640px（对应模板的 `narrow=` 参数）。多行长文本下，左侧图标始终保持顶部对齐。

@demo Cbox/Narrow

## 框内的段落与列表

提示框内的文字字号为 14px，为了避免正文默认的 16px 段距在框内显得松散，框内直接子级的 `p`、`ul`、`ol`、`dl` 段落间距统一收紧为 8px，适配现网常见的「`*` 列表 + 说明文字 + `:` 缩进」混排写法。

框内最后一块元素的下外边距会自动归零（如果收尾的是列表或 `:` 缩进行，最后一个 `li` 或 `dd` 的下外边距也会同步归零），保证框底与框顶留白一致；嵌套子列表则照常沿用正文排版规则。

## 与现网模板的对应

| `Template:Cbox2` | `AkCbox` | CSS 类名 |
|---|---|---|
| `lv=0`（绿，另见 / 提示） | `level="tip"` | `.ak-cbox--tip` |
| `lv=1`（蓝，默认） | `level="info"`（默认） | `.ak-cbox` |
| `lv=2` / `lv=3`（黄 / 橙，注意） | `level="warning"` | `.ak-cbox--warning` |
| `lv=4`（红） | `level="danger"` | `.ak-cbox--danger` |
| — | `level="neutral"` | `.ak-cbox--neutral` |
| `narrow=` | `narrow` | `.ak-cbox--narrow` |

`lv=2` 与 `lv=3` 沿用现网夜间模式做法，统一合并为 `warning` 档位。

其余模板参数的对应方式如下：

- **标题与正文**：`title=` 输出到 `.ak-cbox__title`，`text=` 输出到 `.ak-cbox__body`。
- **自定义配色**：通过行内 CSS 变量覆写，例如 `style="--_c: …; --_bg: …"`。其中 `bg` 对应控制整体底色的 `--_bg`，`iconcolor` 对应控制图标与标题色的 `--_c`；原 `bgleft` 对应的图标栏底色会自动按 `--_c` 的 24% 透明度生成，无需单独指定。
- **图标映射**：原 `mdi=true` + `icon=` 改用皮肤内置的 SVG Sprite 图标，例如 `arrow-top-right-thick` → `i-arrow-ne`、`microphone-message` → `i-mic`、`delete-empty` → `i-trash`，常规提示与警告使用 `i-info` 和 `i-warn`。完整的 MDI 名称映射表由模板维护，如缺少图标可补充至 Sprite（见[图标](/foundations/icons)）。

## Vue API

<PropsTable of="AkCbox" />

## CSS 实现

在模板中输出 `.ak-cbox` 结构，并按等级叠加 `.ak-cbox--tip` / `--warning` / `--danger` / `--neutral` 或 `.ak-cbox--narrow` 修饰类即可：

```html
<div class="ak-cbox ak-cbox--tip">
  <span class="ak-cbox__icon" aria-hidden="true">
    <svg class="ak-icon"><use href="#i-arrow-ne"/></svg>
  </span>
  <div class="ak-cbox__body">
    <div class="ak-cbox__title">另见</div>
    <div>本页面介绍的是干员基础资料，剧情记录请前往干员密录。</div>
  </div>
</div>
```

<CssClasses :files="['components/cbox.css']" />
