---
title: 稀有度 Rarity
component: rarity
---

用于展示干员的稀有度星级。游戏原始数据中的 `rarity` 取值为 `0`–`5`，展示给玩家时统一加 1（即一星至六星）。默认使用 CSS `clip-path` 绘制五角星，大小会自动跟随所在文字的字号缩放，颜色采用设计变量；如果需要与游戏界面保持像素级一致，也可以切换为游戏原图。

## 颜色

星级提供三种配色风格：

- **默认**：采用游戏经典的星级黄色。
- **`white`**：跟随当前主题的正文文字色（浅色主题为深色、深色主题为白色），适合视觉上不需过于抢眼的列表。
- **`tier`**：按星级匹配[官方稀有度色阶](/foundations/color#官方稀有度色阶)（一星灰至六星橙，对应 `.ak-rarity--r1` 至 `.ak-rarity--r6`），颜色随 `value` 自动变化。

@demo Rarity/Variants

## 尺寸

星级尺寸按当前字号比例缩放：`sm` 为 `0.8em`，默认为 `1em`，`lg` 为 `1.4em`。无论嵌入正文还是标题中，都会自然跟随所在行的字号大小。

@demo Rarity/Sizes

## 游戏原图

传入 `src` 属性后，组件切换为游戏原图模式（对应 `.ak-rarity-img`，固定高度 14px）。原图文件名中的数字 `N` 等于「星数减 1」：黄星原图 `rarity_yellow_N.png` 在明暗双主题下保持原色；白星原图 `rarity_N.png` 需要加上 `glyph` 属性（对应 `.ak-glyph`），在浅色主题下自动反相为黑色。

@demo Rarity/Image

## 稀有度色轨

在表格行、卡片或头像上需要体现稀有度颜色时，无需调用 Vue 组件，只需在容器上添加 `data-rarity="1"` 至 `"6"` 属性即可。它会向子树提供两个 CSS 变量：`--ak-r` 为稀有度填充色，`--ak-r-text` 为文字专用色（在浅色主题下会自动加深以确保清晰可读，详见[色彩 · 官方稀有度色阶](/foundations/color#官方稀有度色阶)）。配合下表中的快捷类即可直接使用。

[干员卡](/arknights/op-card)和[干员条目](/arknights/op-row)的头像底色均采用这套机制；[道具](/arknights/item)的裸图标底框同样识别 `data-rarity`，但会渲染对应的游戏道具底图。

```html demo
<div class="ak-flex ak-wrap ak-gap-3 ak-items-center">
  <span data-rarity="6" class="ak-r-chip">6★</span>
  <span data-rarity="5" class="ak-r-chip">5★</span>
  <span data-rarity="4" class="ak-r-chip">4★</span>
  <span data-rarity="3" class="ak-r-chip">3★</span>
  <span data-rarity="2" class="ak-r-chip">2★</span>
  <span data-rarity="1" class="ak-r-chip">1★</span>
</div>
<p class="ak-mt-2"><span data-rarity="6"><span class="ak-r-swatch"></span><b class="ak-r-text">陈</b></span>　<span data-rarity="5"><span class="ak-r-swatch"></span><b class="ak-r-text">德克萨斯</b></span>　<span data-rarity="4"><span class="ak-r-swatch"></span><b class="ak-r-text">桃金娘</b></span></p>
<div data-rarity="6" class="ak-r-bar ak-p-2">左侧稀有度色条（<code>.ak-r-bar</code>）</div>
```

| 类 | 作用 |
|---|---|
| `.ak-r-text` | 文字使用稀有度色（`--ak-r-text`） |
| `.ak-r-bg` | 稀有度色背景配深色文字 |
| `.ak-r-border` | 边框使用稀有度色 |
| `.ak-r-bar` | 左侧粗色条（宽度由 `--ak-bar-w` 定义） |
| `.ak-r-chip` | 20px 高的稀有度色标签芯片 |
| `.ak-r-swatch` | 1em 见方的小色块，常放在干员名称前 |
| `.ak-r-avatar` | 稀有度色渐变头像底，用法见下节 |

## 头像底

给透明背景的干员头像垫上一层稀有度色渐变底，可以让混排在一起的不同星级干员一眼就能区分开，不必再在头像下方或侧边额外拉一道同色色条，避免视觉信息重复。

渐变画法参考现网抽卡模拟器（`GachaSimulatorV2`）：1★ 至 5★ 为顶部稀有度色向下过渡成浅灰 `#e6e5e2`，6★ 为斜向 32° 的奶油色 `#eee2b8` 过渡至六星橙色。所有星级的主题色均采用设计变量 `--ak-r`，避免了旧版模拟器中 4★ 紫偏灰、难以与 1★ 区分的问题。

[干员卡](/arknights/op-card)和[干员条目](/arknights/op-row)的头像已默认启用该渐变底。在其他场景中——如独立[头像](/components/avatar)、公招结果或表格头像列——只需给头像容器加上 `.ak-r-avatar`，并在自身或祖先元素上声明 `data-rarity` 即可生效。下方示例为 `.ak-avatar--lg` 与 `.ak-r-avatar` 的组合效果（2★ 与 1★ 未放头像图，仅展示渐变底色）。

```html demo
<div class="ak-flex ak-wrap ak-gap-2">
  <span class="ak-avatar ak-avatar--lg ak-r-avatar" data-rarity="6"><img src="assets/avatar/char_010_chen_2.png" alt=""></span>
  <span class="ak-avatar ak-avatar--lg ak-r-avatar" data-rarity="5"><img src="assets/avatar/char_102_texas_2.png" alt=""></span>
  <span class="ak-avatar ak-avatar--lg ak-r-avatar" data-rarity="4"><img src="assets/avatar/char_151_myrtle_2.png" alt=""></span>
  <span class="ak-avatar ak-avatar--lg ak-r-avatar" data-rarity="3"><img src="assets/mainpage/avatar/yunji-skin1.png" alt=""></span>
  <span class="ak-avatar ak-avatar--lg ak-r-avatar" data-rarity="2"></span>
  <span class="ak-avatar ak-avatar--lg ak-r-avatar" data-rarity="1"></span>
</div>
```

::: tip 叠加角标与自定义背景
- 头像底的上半部分是高饱和度的稀有度色。如果在头像上叠加黄色星级（在 5★ 金色、2★ 黄绿色底上不易辨认）或白色线稿图标，建议像[干员卡](/arknights/op-card)一样垫一层半透明深色底。
- 叠在 `--ak-r` 上的渐变层由 CSS 变量 `--ak-r-fade` 提供，随 `data-rarity` 自动切换。若要在自定义元素中复用这套渐变背景，直接写 `background: var(--ak-r) var(--ak-r-fade)` 即可。
:::

## 可访问性

CSS 绘制的星形由一组空 `<i>` 元素构成，屏幕阅读器无法直接朗读。`AkRarity` 会在外层自动补充 `role="img"` 与 `aria-label`（默认为「六星」等对应中文星级，可通过 `label` 改写）；切换为游戏原图时，图片的 `alt` 同样默认填写对应星级名。

## Vue API

<PropsTable of="AkRarity" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，可用 `.ak-rarity` 包裹对应数量的空 `<i>` 元素来绘制星级，并通过 `.ak-rarity--white`、`.ak-rarity--r1` 至 `.ak-rarity--r6` 以及 `.ak-rarity--sm` / `--lg` 控制颜色和尺寸；同时建议在 `.ak-rarity` 上手动补齐 `role="img"` 与 `aria-label`。只需稀有度配色时，直接在容器声明 `data-rarity` 并组合上文的 `.ak-r-*` 工具类即可。

<CssClasses :files="['arknights/rarity.css']" />
