<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 目录、折叠与引用

这一页汇总了四项正文结构与交互样式：正文内联目录、通用折叠块、顶层章节折叠以及参考文献。它们分别对应 `base/toc.css`、`base/collapsible.css`、`base/sections.css` 和 `base/references.css` 四个样式文件。

## 正文内联目录

Arknights 皮肤默认通过 `toc: false` 关闭正文内联目录，改由右侧目录导轨或窄屏目录浮层展示，详见[皮肤骨架 · 文章目录](/chrome/toc)。

对于旧版解析器输出或模板手动生成的正文内联目录（`.toc` / `#toc`），`base/toc.css` 为其提供了统一外观：顶部 3px 青色色条、灰色等宽章节编号以及大写加字距的标题栏，其中色条与 1px 细框通过 `border-image` 直角拼接。

## 折叠块（mw-collapsible）

MediaWiki 核心的 `jquery.makeCollapsible` 折叠组件在此处保持原生交互：

- **默认样式**：`[展开]` / `[折叠]` 按钮靠右浮动，外侧方括号由 CSS 在 `.mw-collapsible-toggle-default` 上绘制。
- **盒式面板变体 `.ak-collapse-box`**：加上该类名后，折叠开关会撑满整条浅底标题栏，内容完整收进细框面板中，适合「剧透警告」「完整数据」等需要整块收起的内容。

## 章节折叠

当站点统一使用 Arknights 皮肤后，原本移动端 Minerva 皮肤「点击章节标题即可展开或收起整节内容」的交互体验由皮肤脚本与 `base/sections.css` 完整承接，并扩展至桌面端也可按需开启。干员页的特性、获得方式、天赋、技能，或集成战略页的区域、事件节点与结局等顶层 `h2` 章节，均会自动支持折叠。

### 使用方式与行为

- **点击即开合**：每个顶层 `h2` 标题文字前都会显示一枚 `+` / `−` 按钮（`button.ak-section__toggle`）。点击标题整行或该按钮即可展开或收起整节内容，其中的 `h3` 及以下子节会跟随父节一并开合。点击编辑链接、行内链接或拖选标题文字不会误触发折叠。
- **不干扰搜索与锚点跳转**：收起状态使用原生的 `hidden="until-found"` 而非 `display: none`。页面内容仍保留在 DOM 中，浏览器 `Ctrl+F` 页内搜索可以正常命中已收起章节里的文字，并在命中时自动展开该章节。点击目录、页内锚点或通过带 `#` 的链接访问收起章节内的标题或引用时，也会先自动展开再滚动到位。
- **紧凑的收起外观**：章节收起后，标题行下边距收为 0，相邻收起标题之间仅保留 `space-3` 间距；全部收起时，整页呈现为清爽的章节标题列表。打印页面时，所有章节会自动展开并隐藏开关图标。
- **不启用章节折叠的页面**：没有顶层 `h2` 的页面、MediaWiki 首页（`wgIsMainPage`），以及显式标注 `.mw-parser-output[data-ak-sections="off"]` 或 `body.ak-no-sections` 的页面，均不会启用章节折叠。

你可以前往[干员页样例](https://mooncellwiki.github.io/prts-design/preview/operator.html)点击任意二级标题实际体验。

### 阅读设置控制

章节折叠的开关与初始状态可在[阅读设置](/chrome/prefs)中随时调整，设置保存在本机浏览器，更改后会立即生效：

| 设置项 | 可选值 | 行为说明 |
|---|---|---|
| **章节折叠** | 开启 / 关闭 | 未手动设置时，仅在窄屏（`≤ 639px`）下自动开启，桌面与平板不显示开关（宽屏已有目录导轨）。关闭时会立即展开全部章节，并在 `.mw-parser-output` 上添加 `.ak-sections--off` 隐藏开关。 |
| **章节默认** | 展开（默认）/ 收起 | 决定打开页面时各章节的初始状态。页面不会单独记忆每一节的临时开合状态。 |

::: details 实现与兼容细节（模板与 Gadget 作者）
- **模板无需改造**：脚本直接基于 MediaWiki 1.43 的新版标题结构（`<div class="mw-heading mw-heading2"><h2>…</h2><span class="mw-editsection">…</span></div>`，站点须配置 `$wgParserEnableLegacyHeadingDOM = false`）。
- **DOM 包装方式**：`sections.js`（皮肤与文档预览共用）会将 `.mw-parser-output` 顶层每两个 `.mw-heading2` 之间的内容包裹进 `<section class="ak-section">`，做法与 MobileFrontend 一致。插入标题前的切换按钮不含文本节点，因此 `h2.textContent` 保持不变，不会干扰目录生成或脚本读取标题。
- **动态重渲染**：可视化编辑器（VE）保存或编辑预览重新渲染正文时，皮肤会在 `wikipage.content` 钩子中自动重新初始化。
- **Gadget 注意事项**：依赖 `.mw-parser-output > X` 直接子元素选择器来查找正文内容的脚本可能会受到 `<section>` 包装层的影响，编写时建议使用后代选择器。
:::

## 参考文献

- 正文中的上标角标 `<sup class="reference">` 会适当缩小，避免破坏行高。
- 参考文献列表统一采用 14px 次要文字色，添加 `.reflist.ak-cols-2` 可切换为双栏排布。
- 点击角标跳转到对应条目时，命中的文献（`:target`）会显示淡青底色与细描边，与 `<mark>` 和表格当前行沿用一致的高亮样式。
- `base/typography.css` 已为正文中的 `:target` 元素设置 `scroll-margin-top`，无论是点击角标跳到文献，还是点击「↑」跳回正文角标，目标都会准确停在固定页眉下方，不会被页眉遮挡。

```html demo
<div class="toc" id="toc"><div class="toctitle"><h2>目录</h2><span class="toctogglespan">[<a class="toctogglelabel">隐藏</a>]</span></div><ul><li><a href="#"><span class="tocnumber">1</span> 干员信息</a><ul><li><a href="#"><span class="tocnumber">1.1</span> 属性</a></li><li><a href="#"><span class="tocnumber">1.2</span> 天赋</a></li></ul></li><li><a href="#"><span class="tocnumber">2</span> 技能</a></li><li><a href="#"><span class="tocnumber">3</span> 模组</a></li></ul></div>
<div class="mw-collapsible mw-collapsed ak-collapse-box"><span class="mw-collapsible-toggle mw-collapsible-toggle-default"><a href="#" role="button">展开</a></span><div class="mw-collapsible-content">这里是折叠内容。使用 <code>.ak-collapse-box</code> 变体让 mw-collapsible 变为盒式面板。</div></div>
<div class="mw-references-wrap"><ol class="references"><li id="cite_note-1"><span class="mw-cite-backlink"><a href="#">↑</a></span> <span class="reference-text">《明日方舟》官方网站，鹰角网络。</span></li></ol></div>
```

点击上方「展开」按钮可体验交互效果。示例中的开合由文档预览脚本模拟，在 MediaWiki 站内由核心的 `jquery.makeCollapsible` 驱动。

## CSS

<CssSelectors :files="['base/toc.css', 'base/collapsible.css', 'base/sections.css', 'base/references.css']" />
