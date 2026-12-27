# 在 Wiki 模板中使用

如果你正在为 prts.wiki 编写 wikitext 模板、Lua 模块或 TemplateStyles，**不需要引入任何额外的组件样式，也不需要编写 JavaScript**。Arknights 皮肤已经加载了全部纯 CSS 组件样式，你只需要按约定输出对应的 HTML 结构和类名即可。

打开任意组件文档，点击示例下方的 **「HTML」** 页签，看到的标签结构就是你可以直接照搬进模板的代码：

```html
<div class="ak-cbox ak-cbox--tip">
  <span class="ak-cbox__icon"><svg class="ak-icon"><use href="#i-arrow-ne"/></svg></span>
  <div class="ak-cbox__body">如需了解<b>所有干员的上线时间</b>，可查阅<a href="…">干员上线时间一览</a>页面。</div>
</div>
```

## 编写模板的四条基本规则

1. **最外层加上 `ak-not-prose`**：将 `ak-not-prose` 加在模板输出的最外层容器上，可以防止 Wiki 正文排版（例如标题色条、列表菱形符号、正文链接颜色）误伤模板内部样式——特别是整张卡片作为链接的组件。详见[设计理念 · 正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)。
2. **TemplateStyles 只写模板独有的布局**：通用组件样式由皮肤统一提供，请勿把设计系统的 CSS 复制进模板样式表。
3. **颜色和尺寸都从设计变量取值**：颜色直接写 `var(--ak-accent)`、`var(--ak-bg-surface)` 等语义变量，不要写死具体色值，这样深浅两套主题都会自动生效。间距与字号同样取自 `--ak-space-*`、`--ak-fs-*` 阶梯，但在 TemplateStyles 里要换一种写法，见下节。
4. **不要在模板里试图修改皮肤骨架**：诸如隐藏页面标题、关闭目录、去掉正文白纸底这类页面级设置，TemplateStyles 无法作用到正文容器外部，应交由皮肤层统一处理（详见[首页 · 页面与皮肤的分工](/patterns/home#页面与皮肤的分工)）。

## TemplateStyles 的写法限制

TemplateStyles 保存前会用 css-sanitizer（现网为 6.2.1）逐条校验，有一条不认，整页就无法保存。最容易踩到的是 `var()`：**它只在写颜色的位置有效**，写尺寸时要包一层 `calc()`。

| 不能保存的写法 | 改成 |
|---|---|
| `margin: var(--ak-space-4) 0` | `margin: calc(var(--ak-space-4)) 0` |
| `font-size: var(--ak-fs-sm)` | `font-size: calc(var(--ak-fs-sm))` |
| `border-color: var(--ak-border)` | `border: 1px solid var(--ak-border)` |
| `font-family: var(--ak-font-label)` | 用现成类名（如 `.ak-num`），或写在元素的 `style` 属性里 |
| 自定义变量 `--my-var: …` | 写在元素的 `style` 属性里 |
| `:is()`、`:where()`、`:has()`、`:focus-visible`、`:focus-within` | 拆成多条普通选择器；`:not()` 只带一个参数时可以用 |
| `@container`、`pointer-events`、`scrollbar-width`、`color-mix()` | 确实需要时放进皮肤或小工具 |

`@media`、`position: sticky`、`display: grid`、`min()`、`clamp()` 和 `[style*="…"]` 都可以正常使用。元素自己的 `style` 属性不受上表限制，`style="margin: var(--ak-space-4) 0"` 可以直接写。

## 排版约定

同一页通常由十几个模板拼成，各写各的宽度、间距和字号，页面就会参差不齐。编写或改造模板时按下面几条对齐：

- **宽度跟着正文栏走**：信息表写 `width:100%`，让右边缘与标题、提示框、导航框对齐。确实需要限宽时写 `min(700px, 100%)`，不要写定长像素——iOS 的 WebKit 会把表格的定长宽度当作最小宽度，在手机上撑宽整页。
- **外边距只管上下**：模块之间留 `--ak-space-4`（16px），左右不留。页面两侧的留白由皮肤的 `--ak-gutter` 统一负责。
- **字号只用阶梯上的档位**：不写 `pt`，也不用 `smaller`、`<big>` 逐层缩放。各档用途见[字体与排版 · 字号阶梯](/foundations/typography#字号阶梯)。
- **断点只用 `639px` 与 `1119px`**：与[皮肤骨架](/chrome/responsive)一致，写作 `@media (max-width: 639px)`。同一份内容用一套 HTML 适应各种宽度，不要用 `nomobile` / `nodesktop` 各写一份；「上一个 / 下一个」这类功能不能在手机上直接隐藏。
- **写死底色时，字色一起写死**：底色不随主题变化而字色跟随主题，换到另一套主题就可能看不清。两者的对比度不低于 `4.5:1`，见[无障碍规范 · 色彩对比度](/foundations/accessibility#色彩对比度)。
- **小标签用现成组件**：直角、无发光、无投影，直接用[标签 Tag](/components/tag)、[SP 标签](/arknights/sp)，不要在行内重画。
- **纯导航内容加 `noprint`**：翻页条、导航框对纸面没有意义。

多列宽表的处理见[表格 · 列数很多的表](/content/tables#列数很多的表)。

### 发布前自查

1. 在 `360`、`390`、`768`、`1280px` 四种宽度下，整页都不能左右拖动；表头没有一字一行，角标没有盖住图标。
2. 切换浅色、深色与跟随系统，写死颜色的地方文字仍然清楚。
3. 用 Tab 键走一遍链接和按钮，焦点框完整可见。外层有 `overflow: hidden` 时，焦点框会被裁掉。
4. 打开打印预览，表格右侧没有被截断。

## 游戏数据专用写法（Lua 常用）

- **游戏内富文本**：将 gamedata 中的 `<@ba.vup>文字</>` 转为 `<span class="ak-rt-vup">文字</span>`（也兼容 `.ba-vup` 别名）；术语 `<$ba.stun>文字</>` 转为 `<span class="ak-rt-term" data-ak-tip="术语说明">文字</span>`。详见[游戏内富文本](/arknights/rich-text)。
- **稀有度配色**：在容器上写 `data-rarity="6"`（取值 `1`–`6`），内部元素即可通过 `var(--ak-r)`、`.ak-r-text`、`.ak-r-bar` 等变量和类名自动匹配官方稀有度色阶。详见[稀有度](/arknights/rarity)。
- **职业配色**：在容器上写 `data-prof="warrior"` 等职业代码。详见[职业 / 分支](/arknights/profession)。

## 图标

- **界面线稿图标**：Arknights 皮肤会在页面顶部内置一套 SVG Sprite，模板中通过 `<svg class="ak-icon"><use href="#i-search"/></svg>` 引用，全部可用名称见[图标](/foundations/icons)。若旧模板（如 <code v-pre>{{Cbox2}}</code>）使用 MDI 图标名，可在模板侧维护一张到 `i-*` 的映射表。
- **游戏素材图标**：职业、精英化、潜能、专精、势力等图片继续使用站点 `File:` 命名空间里的现网文件（通过 <code v-pre>{{filepath:}}</code> 获取地址）。白色线稿类游戏图标请加上 `.ak-glyph`，以便在浅色主题下自动反色。详见[图标 · 游戏图标](/foundations/icons#游戏图标)。

## 表单与内置交互

### 表单控件

模板或小工具里直接输出原生 `<input>`、`<select>`、`<button>` 即可获得统一的方舟风格外观，放进表格时还会自动切换为紧凑高度。如需标签、错误校验、步进按钮或自定义开关，再使用 `.ak-field`、`.ak-input-group`、`.ak-number`、`.ak-check` 或 `.ak-switch`。详见[表单控件](/content/forms)。

### 皮肤脚本自带的交互能力

皮肤内置的交互脚本（`skin.js`）通过事件委托为部分纯 CSS 组件提供了开箱即用的交互，模板只需写对约定属性即可启用：

| HTML 约定 | 自动获得的交互效果 |
|---|---|
| `.ak-tabs[data-tabs]` + `.ak-tabpanel[data-tabs]` | 标签页切换 |
| `.ak-panel--collapsible` | 点击面板标题栏展开或收起 |
| `.ak-chip` | 点击切换选中态（`.is-active` / `aria-pressed`） |
| `.ak-btn-group` / `.ak-phase-tabs` / `.ak-skill-levels` 内的按钮 | 组内单选切换，并派发 `akds:select` 事件 |
| `data-scope` + `data-bind="phase"` + `data-bind-phase` / `data-show-phase` | 切换阶段或等级时，自动替换同作用域内的对应数值并控制区块显隐 |
| `input[data-toggle-class][data-toggle-target]` | 勾选时在目标容器（默认最近的 `table`）上切换指定类名，如天赋表的「潜能 / 算法」开关 |
| `.ak-skill-matrix` | 技能参数矩阵的列高亮与描述变量实时替换 |
| `[data-ak-tip]` | 自动补充无障碍描述关联，并为不可聚焦元素补充 `tabindex` |
| `[data-dialog-open="#id"]` / `[data-dialog-close]` | 打开或关闭原生 `<dialog class="ak-dialog">` |

::: tip 与 Vue 小工具避免冲突
如果页面中的某块区域由 Vue 组件（如 `prts-widgets`）自行管理点击状态，给外层容器加上 `data-no-toggle` 属性，皮肤脚本就不会接管其内部的芯片、折叠面板、分段按钮、语音播放钮或技能矩阵点击事件。

PRTS Design 的 Vue 组件已经自带了 `data-no-toggle`，使用 `@mooncellwiki/prts-design-vue` 时无需手动添加；标签页（`[data-tabs]`）和类切换复选框（`[data-toggle-class]`）本身需要显式声明才会生效，也不会干扰 Vue。
:::

## 现网模板与组件对照表

| 现网模板 | 对应设计系统组件 | 改造要点 |
|---|---|---|
| `Template:Cbox2` | [正文提示框 Cbox](/components/cbox) | `lv=0–4` 映射为等级修饰类；自定义颜色写入 `--_bg` / `--_c`；MDI 图标映射至 SVG Sprite |
| `Template:道具图标` | [道具 Item](/arknights/item) | 继续沿用现网合成图 `道具_带框_<名>.png`，仅将外壳类名替换为 `.ak-item` + `.ak-item__count` |
| `Template:材料消耗` · `Template:物品数量角标` | [道具 Item](/arknights/item) | 数量统一用 `.ak-item__count`，不再按场合各写字号 |
| `Template:属性` · `Widget:PropertyCalc` | [属性面板 Attrs](/arknights/attrs) | 搭配原生表单控件与 `wikitable` |
| `Template:干员攻击范围` · `Widget:Range/*` | [攻击范围 Range](/arknights/range) | 输出方格矩阵结构 |
| `Template:天赋列表3` | [天赋条件表 TalentTable](/arknights/talent-table) | 支持潜能与算法两个复选开关 |
| `Template:潜能提升` | [潜能提升一览 PotList](/arknights/pot-list) | 潜能 2–6 格排布，可与属性计算器联动高亮 |
| `Template:技能` | [技能全等级表 SkillSheet](/arknights/skill-sheet) | 也可按版面需要改用[技能参数矩阵](/arknights/skill-matrix) |
| `Template:技能类型` | [SP 标签](/arknights/sp) | 回复类型用 `.ak-sp`，触发方式用 `.ak-sp-trigger`，配色与现网一致 |
| `Template:精英化材料` · `Template:技能升级材料` | [材料表 Materials](/arknights/materials) | 左侧阶段，右侧小号道具列表 |
| `Template:模组` | [模组 Module](/arknights/module) | `类型颜色` 对应 `data-color` 属性 |
| `Template:人员档案` | [档案 Dossier](/arknights/dossier) | 搭配折叠面板或竖排[标签页](/components/tabs) |
| `Template:干员密录` · `Template:悖论模拟` | [档案类卡片 Archive](/arknights/archive) | 统一卡片头、正文与奖励页脚 |
| `:干员/语音记录`（VoiceTable） | [语音 Voice](/arknights/voice) | 多语种台词与音频差分切换 |
| `Template:术语` · `Template:异常效果` | [文字提示 Tooltip](/components/tooltip) | 使用宽版术语提示 `.ak-rt-term.ak-tip--wide` |
| `<tabber>`（TabberNeue） | [TabberNeue](/content/tabber) | 由皮肤直接美化，无需改动 wikitext；自定义切换请用 [Tabs](/components/tabs) |

如需查看整页逐节对照，请参考[干员页样例（陈）](/patterns/operator#现网模板对照)。
