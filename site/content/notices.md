<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 消息框

`base/notices.css` 负责美化 MediaWiki 核心与扩展自动输出的系统提示框，涵盖旧式 `mw-message-box`（如 `Html::warningBox`）、编辑页与特殊页面的 Codex `cdx-message`、维基常用的 <code v-pre>{{ambox}}</code> 表格消息框，以及条目顶部的 `hatnote` 消歧义提示。

所有消息框采用统一的视觉结构：浅色状态背景、左侧 4px 状态色条与 1px 细边框。色条与细框通过 `border-image` 直角拼接，避免转角出现斜边，详见[方舟装饰元素 · 色条与细框](/foundations/decoration#色条与细框)。状态颜色统一通过局部 CSS 变量 `--_c` 驱动，色值全部取自语义设计变量（`--ak-info`、`--ak-warning`、`--ak-danger`、`--ak-success` 及对应的 `-bg` 变量），在深色「终端」与浅色「档案」主题下均能清晰辨识。

```html demo
<div class="mw-message-box mw-message-box-notice">本页面内容基于游戏版本 2.7.61 数据。</div>
<div class="mw-message-box mw-message-box-warning">本条目包含剧情剧透，请谨慎阅读。</div>
<div class="mw-message-box mw-message-box-error">数据校验失败：技能表缺少 skchr_chen_3 等级 10。</div>
<div class="mw-message-box mw-message-box-success">已保存到你的干员计划。</div>
<div class="hatnote">本文介绍干员「陈」。关于假日威龙陈，请见「陈（假日威龙）」。</div>
```

## 表格消息框（ambox）

<code v-pre>{{ambox}}</code> 等表格形式的维护提示框（`table.ambox` / `.messagebox`）沿用同样的色条风格：整体使用浅一档背景，仅通过左侧状态色条区分消息类型。

| 类名 | 语义与色条颜色 |
|---|---|
| `ambox-notice` | 信息（主色青蓝） |
| `ambox-content` | 警告（橙色） |
| `ambox-delete` / `ambox-serious` | 危险（红色） |
| `ambox-style` | 格式提示（黄色） |

```html demo
<table class="ambox ambox-content" style="width:100%"><tr><td class="mbox-text">本条目需要补充更多来源。请协助添加可靠来源。</td></tr></table>
<table class="ambox ambox-style" style="width:100%"><tr><td class="mbox-text">本条目的格式需要整理。</td></tr></table>
```

## 与提示框组件的分工

PRTS Design 中有三类采用色条风格的提示元素，各自有明确的使用场景，请按用途选用，不要混用类名：

| 类型 | 适用场景 | 参考页面 |
|---|---|---|
| 系统消息框（`mw-message-box` / `cdx-message` / `ambox`） | MediaWiki 核心、扩展或维护模板自动输出的提示 | 本页 |
| 正文提示框（`.ak-cbox`） | 编辑在条目正文中书写的提示、补充与跳转说明，对应现网 <code v-pre>{{Cbox2}}</code> | [正文提示框 Cbox](/components/cbox) |
| 界面状态消息（`.ak-message`） | 模板、计算器或交互小部件内部的状态反馈 | [消息 Message](/components/message) |

## CSS

<CssSelectors :files="['base/notices.css']" />
