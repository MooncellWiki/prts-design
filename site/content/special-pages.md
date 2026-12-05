<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 特殊页面

`base/special-pages.css` 负责美化 MediaWiki 核心与扩展直接生成的非正文界面，涵盖版本差异、页面历史、最近更改、搜索结果、通知气泡、Echo 弹窗与编辑标签。这些页面的结构与布局仍由核心自带的样式模块负责（如 `mediawiki.diff`、`mediawiki.special.changeslist`），皮肤只统一替换其中的色彩、字号和视觉强调，使其融入明暗双主题。

| 界面与选择器 | 样式调整内容 |
|---|---|
| 版本差异 `table.diff` | 上下文行采用浅色背景；新增与删除行左侧分别配 3px 绿 / 红状态色条；变动字符用 `--ak-success-bg` 与 `--ak-danger-bg` 淡色高亮，不用高饱和色块；行号使用等宽数字 |
| 页面历史 `#pagehistory` · 最近更改 `.mw-changeslist` | 统一 14px 字号；选中修订项使用淡青背景与左侧青色色条（与侧栏选中项风格一致）；字节增减 `+128` / `−64` 使用绿、红、灰区分并启用等宽数字 |
| 搜索结果 `.mw-search-results` | 结果条目之间以细线分隔；标题 17px 加粗；命中关键词 `.searchmatch` 以青色加粗突出；元信息使用 12px 灰色文字 |
| 通知气泡 `.mw-notification` | 与系统消息框沿用一致的样式：左侧 4px 状态色条、1px 直角细框、大投影，层级取自 `--ak-z-toast` |
| 系统提示 `.usermessage` · `.error` / `.warningbox` / `.successbox` | 映射为设计系统语义状态色（包括「你有新留言」横幅） |
| 编辑标签 `.mw-tag-marker` | 显示为带细框的浅底小标签 |
| Echo 通知弹窗 | 统一弹窗底色，未读条目使用淡青色高亮 |
| Minerva（移动端兼容） | 加载 PRTS Design 设计变量时，同步适配移动端页眉底色 |

::: tip 关于下方示例的呈现效果
这些界面渲染在 `.mw-parser-output` 正文容器之外，不套用正文排版规则；文档站点也未加载 MediaWiki 核心的布局模块，因此下方使用裸示例（`bare` 模式），仅展示皮肤叠加的色彩、字号与强调效果。
:::

```html demo bare
<table class="diff" style="width:100%;border-collapse:collapse">
<tr><td colspan="2" class="diff-lineno">第 12 行：</td><td colspan="2" class="diff-lineno">第 12 行：</td></tr>
<tr><td class="diff-marker"></td><td class="diff-context"><div>|稀有度=6</div></td><td class="diff-marker"></td><td class="diff-context"><div>|稀有度=6</div></td></tr>
<tr><td class="diff-marker" data-marker="−"></td><td class="diff-deletedline"><div>|分支=<del class="diffchange diffchange-inline">剑豪</del></div></td><td class="diff-marker" data-marker="+"></td><td class="diff-addedline"><div>|分支=<ins class="diffchange diffchange-inline">剑豪（近卫）</ins></div></td></tr>
</table>
```

```html demo bare
<ul id="pagehistory" style="list-style:none;padding:0;margin:0">
<li class="selected"><a href="#">2026年8月29日 (六) 17:40</a> <span class="history-user"><a href="#">Doctor</a></span> <span class="comment">（补全模组数据）</span></li>
<li><a href="#">2026年8月20日 (四) 09:12</a> <span class="history-user"><a href="#">Amiya</a></span> <span class="comment">（修正语音记录）</span> <span class="mw-tag-markers"><span class="mw-tag-marker">移动版编辑</span></span></li>
</ul>
<div class="mw-changeslist" style="margin-top:16px"><ul style="list-style:none;padding:0;margin:0">
<li><a href="#">陈</a> · <span class="mw-plusminus-pos">+128</span> · <span class="history-user"><a href="#">Doctor</a></span></li>
<li><a href="#">星熊</a> · <span class="mw-plusminus-neg">−64</span> · <span class="history-user"><a href="#">Amiya</a></span></li>
<li><a href="#">诗怀雅</a> · <span class="mw-plusminus-null">0</span> · <span class="history-user"><a href="#">Kal'tsit</a></span></li>
</ul></div>
```

```html demo bare
<ul class="mw-search-results">
<li class="mw-search-result"><div class="mw-search-result-heading"><a href="#"><span class="searchmatch">陈</span></a></div><div class="searchresult">龙门近卫局特别督察组组长<span class="searchmatch">陈</span>，正依合约前来协助罗德岛的任务。</div><div class="mw-search-result-data">12 KB（1,024 个字）- 2026年8月29日 (六) 17:40</div></li>
<li class="mw-search-result"><div class="mw-search-result-heading"><a href="#">假日威龙<span class="searchmatch">陈</span></a></div><div class="searchresult">假日威龙<span class="searchmatch">陈</span>是游戏《明日方舟》中的六星狙击干员。</div><div class="mw-search-result-data">9 KB（820 个字）- 2026年8月12日 (三) 21:05</div></li>
</ul>
```

此外，皮肤骨架还会针对特殊页面适当收窄正文容器内边距（规则位于 `chrome/special-pages.css`），详见[皮肤骨架](/chrome/)。

## CSS

<CssSelectors :files="['base/special-pages.css']" />
