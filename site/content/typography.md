<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 正文排版

`base/typography.css` 负责美化 wikitext 中最常见的排版元素，包括各级标题、段落、链接、行内标记、列表、引用和代码块。这些规则全部作用于 MediaWiki 解析器的原生输出，编辑无需在正文中书写任何类名。

## 标题

正文标题从二级标题 `h2` 开始；一级标题 `h1` 用作页面主标题，由皮肤骨架的[页面头](/chrome/page-header)控制：

- **`h2`**：延续官网标题风格，包含左侧 4px 青色色条、1px 细底线，以及底线左端 96px 长的青色短横条。
- **`h3`**：左侧配 3px 灰色色条。
- **`h4`–`h6`**：依次收小字号；`h6` 额外设为全大写并增加字距，适合用作英文小节标示。

标题右侧的「编辑」段落链接默认半透明，鼠标悬停在标题行上时才会完全显示；触屏设备没有悬停交互，会始终保持清晰可见。当启用可视化编辑器出现多条编辑链接（例如同时显示「编辑」与「编辑源代码」）时，链接之间的分隔符 `|` 由 CSS 自动绘制。

```html demo
<div class="mw-heading mw-heading2"><h2 id="技能">技能</h2><span class="mw-editsection"><span class="mw-editsection-bracket">[</span><a href="#">编辑</a><a href="#">编辑源代码</a><span class="mw-editsection-bracket">]</span></span></div>
<p>龙门近卫局特别督察组组长陈，正依合约前来协助罗德岛的任务。</p>
<div class="mw-heading mw-heading3"><h3 id="鞘击">技能 1 · 鞘击</h3><span class="mw-editsection"><span class="mw-editsection-bracket">[</span><a href="#">编辑</a><span class="mw-editsection-bracket">]</span></span></div>
<p>下次攻击造成相当于攻击力 200% 的物理伤害。</p>
<h4>四级标题</h4>
<h5>五级标题</h5>
<h6>Level 6 · 六级标题</h6>
```

::: warning 需要启用新版标题 DOM
编辑链接的「悬停显形」与「靠右对齐」依赖 MediaWiki 的新版标题结构（`<div class="mw-heading"><h2>…</h2><span class="mw-editsection">…</span></div>`），站点需配置 `$wgParserEnableLegacyHeadingDOM = false`。

如果仍停留在旧版结构（`<h2><span class="mw-headline">…</span><span class="mw-editsection">…</span></h2>`），标题本身的色条样式仍可正常显示，但编辑链接的交互与排版规则不会生效。
:::

## 链接与行内元素

全站链接统一使用青蓝色系，不引入传统浏览器的紫色已访问态。各类链接与行内标记的视觉规范如下：

- **普通内链**：使用 `--ak-link`，鼠标悬停时显示 1px 下划线。
- **已访问链接**：在原青蓝色基础上柔和褪色，悬停时恢复为完整的 `--ak-link-hover`。色值与对比度计算详见[色彩 · 链接](/foundations/color#链接)。
- **红链（`a.new`）**：使用 `--ak-link-new` 标识尚未创建的页面。
- **外部链接（`a.external`）**：文字后自动附加一枚通过 CSS Mask 绘制的外链图标，颜色随 `currentColor` 变化；位于 `.plainlinks` 容器内时自动隐藏该图标。
- **自身链接（`a.mw-selflink`）**：指向当前页面的链接不可点击，仅以加粗显示。
- **高亮 `<mark>`**：采用淡青底色，与引用锚点高亮（`:target`）和表格当前行保持一致，不使用传统荧光黄。
- **键盘按键 `<kbd>` 与行内代码 `<code>`**：均带有浅色底与细框，方便在行文中与普通文字区分。

```html demo
<p><a href="./%E5%B9%B2%E5%91%98%E4%B8%80%E8%A7%88">普通内链</a> · <a href="#">已访问链接（href="#" 即本页，浏览器视为已访问）</a> · <a href="./%E4%B8%8D%E5%AD%98%E5%9C%A8" class="new">红链（不存在页面）</a> · <a class="external" href="https://ak.hypergryph.com/">外部链接</a> · <a href="#" class="mw-selflink">自身链接</a> · <abbr title="Rhodes Island">缩写</abbr> · <mark>高亮</mark> · <kbd>Ctrl</kbd>+<kbd>K</kbd> · <code>{{模板}}</code> · 上标<sup class="reference"><a href="#">[1]</a></sup></p>
<div class="ak-message ak-message--neutral ak-fs-sm"><div class="ak-message__body">
  <b>已访问 · visited</b>：不换色相（不用紫），就是同一个链接色「褪一层」——亮色 <code>#2C6B88</code>（= 链接色 55% + <code>--ak-fg-muted</code> 45%，白底 5.9:1），暗色 <code>#3F8EA4</code>（= 青 62% + 画布 38%，黑底 5:1）；写死算好的实色，不依赖 <code>color-mix</code>。悬停回到完整的 <code>--ak-link-hover</code>。
  <span class="ak-fg-muted">注意 <code>:visited</code> 里写 rgba / 半透明无效——浏览器为防历史嗅探只取 RGB 丢掉 alpha，所以「透明度」必须混成实色。</span>
  <div class="ak-flex ak-gap-3 ak-wrap ak-items-center ak-mt-2" style="font-weight:600">
    <span style="color:var(--ak-link)">链接</span>
    <span style="color:var(--ak-link-visited)">已访问（褪色青）</span>
    <span style="color:var(--ak-link-hover)">悬停</span>
  </div>
</div></div>
```

### 分隔线

普通水平分隔线 `<hr>` 为 1px 细线，上下各留 32px 间距；放在表格单元格内时，上下间距会自动收紧至 8px，用于单元格内部分段。添加 `.ak-hr-accent` 后，左端会增加一段 96px 的青色短横条，与 `h2` 标题的装饰呼应。

```html demo
<p>上一段。</p>
<hr>
<p>普通分隔线之后。</p>
<hr class="ak-hr-accent">
<p>带短横条的分隔线之后。<small>small 随父字号相对缩小</small></p>
```

## 列表

- **无序列表 `<ul>`**：项目符号为 5px 的青色菱形（正方形旋转 45°，呼应源石意象）；嵌套子列表的菱形会自动转为灰色。详见[设计理念 · 菱形：源石母题](/foundations/principles#菱形-源石母题)。
- **有序列表 `<ol>`**：通过 `::marker` 将序号设为 Bender 粗体与青色强调。
- **定义列表 `<dl>`**：术语 `<dt>` 自动加粗，释义 `<dd>` 保持缩进。

```html demo
<ul><li>先锋 · 部署费用低，回复部署费用<ul><li>冲锋手 / 尖兵 / 执旗手</li></ul></li><li>近卫 · 近战输出</li><li>重装 · 阻挡与承伤</li></ul>
<ol><li>选择干员</li><li>确认精英化阶段</li><li>查看材料</li></ol>
<dl><dt>信赖</dt><dd>提升至 100% 后属性加成达到上限。</dd><dt>潜能</dt><dd>通过重复获得干员提升。</dd></dl>
```

## 引用与代码块

- **引用块 `<blockquote>`**：左侧配 4px 青色色条，搭配浅一档背景与次要文字色。
- **诗歌块 `<poem>`**：左侧仅保留一道 1px 细线。当 `<poem>` 放在表格单元格内时，会自动隐藏这道细线——因为模板常借用 `<poem>` 来保留换行，此时不需要额外的引用竖线。
- **预格式化块 `<pre>` 与高亮代码 `.mw-highlight`**：使用下沉背景，配左侧 3px 青色色条与 1px 细框。色条与细框通过 `border-image` 直角拼接，避免不同宽度边框在转角处产生斜边，详见[方舟装饰元素 · 色条与细框](/foundations/decoration#色条与细框)。
- **折行规则**：正文里的普通 `<pre>` 默认自动折行，避免编辑误用行首空格缩进或讨论区留言时出现整行撑宽；由 SyntaxHighlight 生成的 `.mw-highlight` 以及代码页面中的 `.mw-code` 则保持不折行，超宽时横向滚动。

```html demo
<blockquote><p>「博士，现在起由我担任你的护卫。」</p><p class="ak-fs-xs ak-fg-muted">—— 陈 · 任命助理</p></blockquote>
<pre>{{干员信息
|名称=陈 |稀有度=6 |职业=近卫 |分支=剑豪
}}</pre>
```

## 辅助工具类

| 类名 | 作用 |
|---|---|
| `.ak-not-prose` | 标在模板输出的最外层容器上，让内部子树退出正文排版（详见[正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)） |
| `.ak-hr-accent` | 为 `<hr>` 左侧添加 96px 青色短横条 |
| `.ak-text-sm` / `.ak-text-xs` | 将文字设为 14px / 12px |
| `.ak-muted` | 使用 `--ak-fg-muted` 显示次要文字 |

## CSS

为便于阅读，下表省略了正文排版选择器末尾的 `:not(:where(.ak-not-prose, .ak-not-prose *))`。由于 `:where()` 的选择器权重为 0，这一后缀不会改变原有规则的优先级。

<CssSelectors :files="['base/typography.css']" />
