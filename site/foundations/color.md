# 色彩

PRTS Design 的颜色变量分为三层，自下而上逐层抽象：

```text
原始色板（Primitive）  --ak-gray-800 / --ak-cyan-500 / --ak-rarity-6 …        标明出处的固定色值
语义变量（Semantic）   --ak-bg-surface / --ak-fg-muted / --ak-accent …        随明暗主题自动切换
Codex 桥接（Bridge）   --background-color-base / --color-progressive …        映射给 MediaWiki 核心 UI
```

**编写组件、模板或 TemplateStyles 时，请一律使用「语义变量」**，不要直接使用原始色值，这样才能同时在深色和浅色主题下保持正确的对比度。

::: tip 点击即可复制
下方色板中，点击任意色块即可直接复制对应的 `var(--ak-…)` 写法。
:::

## 原始色板

原始色板的每个色值都来源于《明日方舟》官网样式、游戏解包 UI 素材或游戏数据表（`gamedata`）。

<details>
<summary>查看主要颜色出处对照表</summary>

| 变量 | 来源 | 典型用途 |
|---|---|---|
| `gray-50` `#F5F5F5` | 游戏浅色面板 `left_bkg` | 浅色模式页面底色 |
| `gray-500 / 600 / 700` | 游戏 `btn_done`、`max_bg`、`btn_account_center` | 灰阶辅助色 |
| `gray-800` `#313131` | 游戏标准按钮 `btn_off` / `black_btn` | 默认按钮背景 |
| `gray-200 / 400 / 850 / 900` | 官网样式 | 官网中性灰与面板底色 |
| `gray-950` `#181818` / `1000` `#000` | 游戏深底 / 官网背景 | 深色模式页面底色 |
| `cyan-500` `#18D1FF` | 官网 CSS | 深色模式主强调色 |
| `cyan-400 / 300 / 200` | 游戏 `select_round` / 官网 | 深色链接与悬停态 |
| `blue-500` `#0098DC` | 游戏 `selected_back`、`bkg_openserver`、`<ba.vup>` | 浅色模式主强调色、富文本增益 |
| `blue-400 / 600` | `<ba.kw>` / 游戏 `toggle_on` | 关键词高亮、开关开启 |
| `yellow-500` `#FFD800` | 游戏 `go_to_shop`、经验环 | 次强调、稀有度与提示 |
| `yellow-600` `#FFC90E` | `<ga.subtitle>` | 卡池副标题 |
| `lime-400 / 500 / 600` | 游戏 SP 消耗底色 / 官网 | 技力消耗与自动回复 |
| `orange-400 / 500 / 600` | 六星稀有度 / `<ba.rem>` / 任务追踪 | 六星标识、提醒 |
| `red-400 / 500 / 600` | `<ba.vdown>` / `<ba.enemy>` / 游戏 NEW | 减益、敌方单位、NEW 标记 |
| `red-700 / 800 / 900` | Breaking News / 确认按钮 / 专精三角 | 危险横幅、危险动作、专精标识 |
| `green-500` `#2FAC78` | `<ba.gild>` | 蚀刻章镀层、成功状态 |
| `purple-400` `#BF96ED` | 四星稀有度 | 四星标识 |

</details>

### 中性灰阶

<TokenTable prefix="color.neutral" />

### 品牌强调色（青 / 蓝）

<TokenTable prefix="color.brand" />

### 辅助功能色（黄 / 绿 / 橙 / 红 / 紫）

<TokenTable prefix="color.yellow" />
<TokenTable prefix="color.lime" />
<TokenTable prefix="color.orange" />
<TokenTable prefix="color.red" />
<TokenTable prefix="color.green-purple" />

### 官方稀有度色阶

色值取自 `gamedata/excel/sandbox_table.json` 中的 `charRarityColorList`。填充色使用 `--ak-rarity-N`，文字使用 `--ak-rarity-N-text`（在浅色主题下会自动加深，确保在白底上清晰可读）。

<TokenTable prefix="color.rarity" />

**用法**：在容器上添加 `data-rarity="1"` 到 `"6"`，内部子元素即可直接使用 `var(--ak-r)`（填充色）、`var(--ak-r-text)`（文字色），或快捷类 `.ak-r-text`、`.ak-r-bg`、`.ak-r-border`、`.ak-r-bar`、`.ak-r-chip`、`.ak-r-swatch`。星级组件详见[稀有度](/arknights/rarity)。

```html demo
<div class="ak-flex-col ak-gap-3">
  <div class="ak-flex ak-gap-2 ak-wrap"><span data-rarity="1" class="ak-r-chip">★1 #BABABA</span><span data-rarity="2" class="ak-r-chip">★2 #D3DC35</span><span data-rarity="3" class="ak-r-chip">★3 #82C5F5</span><span data-rarity="4" class="ak-r-chip">★4 #BF96ED</span><span data-rarity="5" class="ak-r-chip">★5 #EFD691</span><span data-rarity="6" class="ak-r-chip">★6 #FF9433</span></div>
  <div class="ak-flex ak-gap-4 ak-wrap"><span data-rarity="6" class="ak-r-text ak-fw-700">六星文字色</span><span data-rarity="5" class="ak-r-text ak-fw-700">五星文字色</span><span data-rarity="4" class="ak-r-text ak-fw-700">四星文字色</span><span data-rarity="3" class="ak-r-text ak-fw-700">三星文字色</span><span data-rarity="2" class="ak-r-text ak-fw-700">二星文字色</span><span data-rarity="1" class="ak-r-text ak-fw-700">一星文字色</span></div>
</div>
```

### 技能 SP 回复类型色

分别对应自动回复、攻击回复、受击回复与被动四种游戏内技力条配色。触发方式不使用彩色，而是通过黑白反色区分（手动触发黑底白字，自动触发灰底）。详见 [SP 标签](/arknights/sp)。

<TokenTable prefix="color.sp" />

```html demo
<div class="ak-flex ak-gap-2 ak-wrap ak-items-center"><span class="ak-sp">自动回复</span><span class="ak-sp ak-sp--attack">攻击回复</span><span class="ak-sp ak-sp--hit">受击回复</span><span class="ak-sp ak-sp--passive-recovery">被动回复</span><span class="ak-sp ak-sp--passive">被动</span><span class="ak-sp-trigger">手动触发</span><span class="ak-sp-trigger ak-sp-trigger--auto">自动触发</span><span class="ak-sp-cost">25</span><span class="ak-sp-init">14</span></div>
```

## 语义变量（组件与模板使用这一层）

「档案（浅色）」与「终端（深色）」两套主题地位等同。下列变量会根据当前主题自动解析为对应色值。

### 背景与表面

<TokenTable prefix="theme.background" themed />

### 文字

<TokenTable prefix="theme.foreground" themed />

### 强调色

<TokenTable prefix="theme.accent" themed />

### 链接

<TokenTable prefix="theme.link" themed />

PRTS Design 的已访问链接不改用紫色，而是让原本的青蓝色「褪淡一层」，悬停时再恢复为完整的 `--ak-link-hover`。

::: details 为什么 `--ak-link-visited` 使用算好的实色而不是半透明？
浏览器为了防止历史记录嗅探，会忽略 `:visited` 规则中的透明度通道（alpha），只保留 RGB。因此我们直接把混合后的实色（浅色为链接色 55% + 次要文字色 45%，深色为青色 62% + 画布底色 38%）写进变量中，也不依赖较新的 `color-mix()`。如果你的活动主题自定义了链接色，请同步覆写 `--ak-link-visited`。
:::

### 边框、焦点与选区

<TokenTable prefix="theme.border" themed />

### 状态色

<TokenTable prefix="theme.status" themed />

### 游戏内富文本色

对应游戏数据 `gamedata_const.richTextStyles` 中的 `<@ba.vup>` 等富文本标记。深色模式直接使用游戏原色，浅色模式逐个调深以确保达到 WCAG AA 对比度。详见[游戏内富文本](/arknights/rich-text)。

<TokenTable prefix="theme.rich-text" themed />

```html demo
<table class="wikitable ak-compact" style="width:100%">
<tr><th>游戏标签</th><th>类名</th><th>游戏原色</th><th>渲染示例</th></tr>
<tr><td>&lt;@ba.vup&gt;</td><td>.ak-rt-vup</td><td>#0098DC</td><td>攻击力<span class="ak-rt-vup">+50%</span></td></tr>
<tr><td>&lt;@ba.vdown&gt;</td><td>.ak-rt-vdown</td><td>#FF6237</td><td>防御力<span class="ak-rt-vdown">-30%</span></td></tr>
<tr><td>&lt;@ba.rem&gt;</td><td>.ak-rt-rem</td><td>#F49800</td><td>造成<span class="ak-rt-rem">法术</span>伤害</td></tr>
<tr><td>&lt;@ba.kw&gt;</td><td>.ak-rt-kw</td><td>#00B0FF</td><td>普通攻击连续造成<span class="ak-rt-kw">两次</span>伤害</td></tr>
<tr><td>&lt;@ba.talpu&gt;</td><td>.ak-rt-talpu</td><td>#0098DC</td><td>攻击力+6%<span class="ak-rt-talpu">（+1%）</span></td></tr>
<tr><td>&lt;$ba.stun&gt;</td><td>.ak-rt-term</td><td>—</td><td>令目标<span class="ak-rt-term" data-ak-tip="晕眩：无法移动、攻击、使用技能">晕眩</span>1.5秒</td></tr>
<tr><td>&lt;@tu.imp&gt;</td><td>.ak-rt-imp</td><td>#FF0000</td><td><span class="ak-rt-imp">注意：</span>本关卡无法撤退</td></tr>
<tr><td>&lt;@ba.enemy&gt;</td><td>.ak-rt-enemy</td><td>#D83C3C</td><td><span class="ak-rt-enemy">敌方</span>单位</td></tr>
<tr><td>&lt;@ba.gild&gt;</td><td>.ak-rt-gild</td><td>#2FAC78</td><td><span class="ak-rt-gild">镀层</span></td></tr>
<tr><td>mission.levelname</td><td>.ak-rt-level</td><td>#FFDE00</td><td>通关<span class="ak-rt-level">1-7</span></td></tr>
</table>
```

### 稀有度文字色

<TokenTable prefix="theme.rarity-text" themed />

### 装饰变量

<TokenTable prefix="theme.decoration" themed />

## 主题切换机制

### MediaWiki 环境

沿用 MediaWiki 1.43 标准的客户端偏好类名，挂在 `<html>` 上：

```text
html.skin-theme-clientpref-os      跟随系统深浅色（默认）
html.skin-theme-clientpref-day     档案模式（浅色）
html.skin-theme-clientpref-night   终端模式（深色）
```

在脚本中可通过 `mw.user.clientPrefs.set('skin-theme', 'night')` 切换主题。

### 站外页面与局部主题

在纯 HTML、Vue 或 Storybook 环境中，使用 `data-theme="light"` 或 `data-theme="dark"` 切换主题：

- 挂在 `<html>` 上作用于整页；
- 挂在 `.ak-scope[data-theme="dark|light"]`（Vue 为 `<AkScope theme="dark|light">`）上可让**局部区块固定使用某一套主题**，不受页面其余部分影响，详见[作用域](/components/scope)。

## 活动主题接口（页眉、头图与画布）

皮肤顶栏在深浅主题下都保持深色。如果在大版本活动期间需要更换页眉配色、站标、头图或背景底纹，站点小工具只需覆写以下这组接口变量，无需编写覆盖选择器。完整示例见[头图与活动主题](/chrome/theming)。

<TokenTable prefix="chrome" />

## MediaWiki Codex 颜色桥接

MediaWiki 1.43 核心界面与部分扩展（Codex 组件、消息框、Echo 通知等）依赖 Codex 变量。`bridge-codex.css` 将这些变量映射到 PRTS Design 语义变量，使核心界面自动跟随明暗主题。

> 该文件仅由 Arknights 皮肤加载，不包含在 `tokens.css` 或 npm 独立 CSS 包中，以免影响其他 MediaWiki 皮肤原有的 Codex 配色。

<TokenTable prefix="codex" />

::: details 变量源文件与构建方式
所有变量以 W3C DTCG 格式维护在 `packages/tokens/src/` 下的 JSON5 文件中。修改后运行 `pnpm tokens`（基于 Style Dictionary），会自动同步生成 `tokens.css`、`bridge-codex.css` 与 `tokens.json`。请勿手动修改生成产物。
:::
