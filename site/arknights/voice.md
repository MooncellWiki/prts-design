---
title: 语音 Voice
component: voice
---

对应现网干员语音记录（<code v-pre>{{:干员/语音记录}}</code> 中的 VoiceTable）。每条语音占据一行，由播放按钮、标题行（包含语音标题及可选解锁条件）和台词正文构成，整体带有列表外框与悬停行高亮效果。当前选中的语种只在上方的切换工具栏中标明，不在每条语音内重复显示。

## 语种切换

给 `AkVoiceList` 传入 `languages` 数组（每项为 `{ value, label, cv? }`）后，列表上方会自动生成一排附带配音演员（CV）名称的语种切换按钮，并通过 `v-model` 绑定当前语种。

每个 `AkVoice` 的 `text` 与 `src` 可传入按语种键映射的对象（如 `{ cn, yue, jp, en, kr }`），跟随列表选择自动切换；若某条语音缺少当前语种的数据，会自动回退至第一项可用内容。切换语种只会替换台词与音频地址。

音频地址由调用方提供（下方示例采用现网 `torappu.prts.wiki` 的同源音频地址）。播放器基于浏览器原生 `Audio` 实现，并采用**全页互斥播放**策略：点击另一条语音时会自动停止当前正在播放的音频，再次点击正在播放的条目则停止播放。播放中按钮会变为暂停图标，标题行旁同时出现跳动的声波动画。

@demo Voice/Languages

## 文本与语种分开选

在现网语音记录中，「文本语言」和「音频语种」是两套独立的选项：

- **文本**：指台词文字的语言（如中文、日文、繁体中文、中文-方言等），支持多选同屏对照，也可以全部取消勾选；
- **语种**：指音频播放的配音差分（如日语、中文-普通话、中文-方言等），必须选中一项，并附带对应的 CV 名称。

给 `AkVoiceList` 额外传入 `texts`（`{ value, label }`）即可开启拆分模式：上方工具栏 `.ak-voice-toolbar` 会多出一排「文本」多选芯片，通过 `v-model:shown-texts` 绑定已选中的文本语言（未绑定时默认选中第一项），而 `languages` 仅控制音频语种。两组切换条默认排在一行，空间不足时「语种」整组换行。

在这种模式下，`AkVoice` 的 `text` 按文本语言键组织，同时选中的多种文本会各占一行展示（`.ak-voice__text` 设置了 `white-space: pre-line`），`src` 仍按音频语种键组织。`prts-widgets` 中的 VoiceTable 正是采用这套结构。

@demo Voice/Split

## 单一语种

不传 `languages` 时，列表上方不会渲染切换条，`AkVoice` 的 `text` 与 `src` 直接传入字符串即可，`lang` 属性仅用于标注台词的 HTML `lang`。没有音频地址的条目，播放按钮会自动压暗并置为禁用状态。

@demo Voice/Basic

## 音频下载

给 `AkVoice` 传入 `download` 地址（格式与 `src` 相同，可为字符串或按语种映射的对象）后，播放按钮旁会出现一枚同款方形下载按钮（深色方块配线稿图标 `#i-download`）。它渲染为原生 `<a download>` 链接，保存时的文件名可通过 `download-name` 指定。

在现网页面中，独立的 `/语音记录` 页面会提供 torappu 的 `.wav` 下载地址（由服务端根据 `?filename=` 写入 `Content-Disposition` 响应头），而嵌入在干员主页面中的语音表通常不提供下载按钮。

## 键盘与可访问性

- **动作按钮**：播放按钮是原生 `<button>`，读作「播放 + 标题」，通过 `aria-pressed` 表示正在播放；下载按钮是原生 `<a download>`，读作「下载 + 标题」。
- **语种切换组**：切换条设置 `role="group"` 并以「语种」小标作为组名，各语种芯片使用 `aria-pressed` 标明选中态。
- **语种发音提示**：台词区域自动映射对应的 HTML `lang` 属性（`cn` → `zh-Hans`、`yue` → `yue`、`jp` → `ja`、`en` → `en`、`kr` → `ko`），使屏幕阅读器能按正确语种朗读。

::: details 避免与皮肤脚本的全局委托冲突
皮肤脚本会在 `document` 层级替纯 CSS 模板输出的芯片和播放按钮自动切换 `is-active` / `is-playing` 状态，以便静态页面也能展示交互效果（详见[CSS 实现](#css-实现)）。Vue 版的语种切换条与播放按钮会自动加上 `data-no-toggle` 以退出这层全局委托，避免两边重复切换状态。如果你自行编写 `.ak-voice` 结构并由自定义脚本管理状态，请同样添加 `data-no-toggle`。
:::

## Vue API

### AkVoiceList

<PropsTable of="AkVoiceList" />

### AkVoice

<PropsTable of="AkVoice" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，语音记录分为切换工具栏与语音列表两部分：

- **切换工具栏**：单排切换条使用 `.ak-voice-langs`，内部放置 `.ak-overline` 标签与一组 `.ak-chip[aria-pressed]` 芯片（CV 名称写在 `<small>` 内）；如果同时存在「文本」和「语种」两条切换条，在外层包裹 `.ak-voice-toolbar` 即可同行排布并在窄屏时整组换行。
- **语音列表**：外层容器使用 `.ak-voice-list`，每条语音使用 `.ak-voice`。左侧放播放按钮 `.ak-voice__play`（无音频时加原生 `disabled` 属性，播放中加 `.is-playing`）以及可选的下载按钮；右侧容器依次放置标题行 `.ak-voice__title`（可包含 5 个 `<i>` 组成的 `.ak-voice__wave` 声波动画）、可选的解锁条件 `.ak-voice__cond` 与台词正文 `.ak-voice__text`。在手机窄屏下，标题与按钮保持同行，台词自动换行占满整行宽度。

模板中如需添加下载按钮，紧跟在播放按钮后插入以下标记即可：

```html
<a class="ak-voice__download" href="…" download="…" aria-label="下载 任命助理">
  <svg class="ak-icon"><use href="#i-download"/></svg>
</a>
```

对于未标注 `data-no-toggle` 的静态模板结构，皮肤脚本会自动替芯片切换 `.is-active` / `aria-pressed`、替播放按钮切换 `.is-playing`（仅展示演示状态，不会实际播放音频）；由独立脚本管理状态时，请在容器上标注 `data-no-toggle`。

<CssClasses :files="['arknights/voice.css']" />
