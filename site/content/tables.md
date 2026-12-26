<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 表格

`base/tables.css` 用于美化 Wiki 中最常用的 `{| class="wikitable"` 数据表，以及 Cargo 查询结果和系统核心表格。PRTS 表格以清晰呈现数据为先，采用浅底表头、1px 细网格线和等宽右对齐数字，不做多余装饰。

## 基本样式（wikitable）

表头单元格 `th` 使用浅一档背景色，文字加粗居中；普通单元格使用 1px `--ak-border` 细线分隔。表格默认不开启行悬停高亮，仅在显式添加 `ak-hover` 类时生效。

对于可排序表格（添加 `sortable` 类，由 `jquery.tablesorter` 驱动），表头右侧会显示 `⇅` 图标；点击排序后，当前排序列会切换为青色 `↑` 或 `↓`。

```html demo
<div class="ak-table-scroll"><table class="wikitable jquery-tablesorter ak-striped ak-hover" style="width:100%">
<tr><th class="headerSort">干员</th><th class="headerSort headerSortDown">稀有度</th><th>职业</th><th class="headerSort">生命</th><th class="headerSort">攻击</th><th class="headerSort">防御</th><th>阵营</th></tr>
<tr><td><a class="ak-op-row" href="#"><span class="ak-avatar" data-rarity="6"><img src="assets/avatar/char_010_chen_2.png" alt=""></span><span><span class="ak-op-row__name">陈</span><span class="ak-op-row__meta">剑豪 · LM04</span></span></a></td><td><span class="ak-rarity ak-rarity--r6"><i></i><i></i><i></i><i></i><i></i><i></i></span></td><td><span class="ak-prof-label"><span class="ak-prof ak-prof--sm"><img src="assets/profession/warrior.png" alt=""></span>近卫</span></td><td class="num">2880</td><td class="num">610</td><td class="num">352</td><td>龙门近卫局</td></tr>
<tr><td><a class="ak-op-row" href="#"><span class="ak-avatar" data-rarity="6"><img src="assets/avatar/char_172_svrash_2.png" alt=""></span><span><span class="ak-op-row__name">银灰</span><span class="ak-op-row__meta">领主 · KJ01</span></span></a></td><td><span class="ak-rarity ak-rarity--r6"><i></i><i></i><i></i><i></i><i></i><i></i></span></td><td><span class="ak-prof-label"><span class="ak-prof ak-prof--sm"><img src="assets/profession/warrior.png" alt=""></span>近卫</span></td><td class="num">2880</td><td class="num">660</td><td class="num">352</td><td>喀兰贸易</td></tr>
<tr><td><a class="ak-op-row" href="#"><span class="ak-avatar" data-rarity="5"><img src="assets/avatar/char_102_texas_2.png" alt=""></span><span><span class="ak-op-row__name">德克萨斯</span><span class="ak-op-row__meta">尖兵 · PL03</span></span></a></td><td><span class="ak-rarity ak-rarity--r5"><i></i><i></i><i></i><i></i><i></i></span></td><td><span class="ak-prof-label"><span class="ak-prof ak-prof--sm"><img src="assets/profession/pioneer.png" alt=""></span>先锋</span></td><td class="num">2050</td><td class="num">545</td><td class="num">371</td><td>企鹅物流</td></tr>
<tr><td><a class="ak-op-row" href="#"><span class="ak-avatar" data-rarity="4"><img src="assets/avatar/char_151_myrtle_2.png" alt=""></span><span><span class="ak-op-row__name">桃金娘</span><span class="ak-op-row__meta">执旗手 · PL33</span></span></a></td><td><span class="ak-rarity ak-rarity--r4"><i></i><i></i><i></i><i></i></span></td><td><span class="ak-prof-label"><span class="ak-prof ak-prof--sm"><img src="assets/profession/pioneer.png" alt=""></span>先锋</span></td><td class="num">1583</td><td class="num">386</td><td class="num">223</td><td>—</td></tr>
</table></div>
```

示例中单元格内部的干员行、稀有度星级和职业图标属于方舟专用组件，分别见[干员行](/arknights/op-row)、[稀有度](/arknights/rarity)和[职业](/arknights/profession)；表格样式本身只负责网格线与底色。

## 纵向行头（th 当行头）

PRTS 中的属性表和信息表经常将 `th` 竖排用作行头。皮肤会自动区分**列头行**与**纵向行头**：

- 只有「整行全是 `th`，且紧随其后的是数据行」的真正表头行下方，才会绘制加粗的 2px 分隔底线；多行表头仅在最后一行表头下方加粗。
- 竖排的行头单元格保持普通的 1px 细线，与右侧 `td` 严密对齐，避免出现每一格都被粗线隔断的视觉杂乱。

::: details 浏览器兼容说明
上述表头识别依赖 CSS `:has()` 选择器。在不支持 `:has()` 的旧版浏览器中，所有边框会优雅降级为统一的 1px 细线，仅通过浅底色区分表头与数据单元格。
:::

```html demo
<div class="ak-flex-col ak-gap-4">
<table class="wikitable ak-mb-0" style="width:100%">
<tr><th style="width:28%">再部署时间</th><td>70s</td><th style="width:28%">初始部署费用</th><td>16→18</td></tr>
<tr><th>阻挡数</th><td>2</td><th>攻击间隔</th><td>1.5s</td></tr>
<tr><th>所属势力</th><td colspan="3"><a href="#">罗德岛</a></td></tr>
<tr><th>隐藏势力</th><td colspan="3"><a href="#">叙拉古</a></td></tr>
</table>
<table class="wikitable ak-mb-0" style="width:100%">
<tr><th></th><th>精英0 1级</th><th>精英0 满级</th><th>精英1 满级</th><th>精英2 满级</th></tr>
<tr><th>生命上限</th><td class="num">1001</td><td class="num">1431</td><td class="num">1884</td><td class="num">2385</td></tr>
<tr><th>攻击</th><td class="num">333</td><td class="num">477</td><td class="num">628</td><td class="num">796</td></tr>
<tr><th>防御</th><td class="num">217</td><td class="num">311</td><td class="num">410</td><td class="num">520</td></tr>
<tr><th>法术抗性</th><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num">0</td></tr>
</table>
</div>
```

## 数字列

给数值单元格加上 `td.num` 或在单元格内部使用 `.num` 后，数字会自动右对齐并启用等宽数字 `tabular-nums`，方便纵向对比数值。

**表格中的数字一律使用正文字体。** 思源黑体的数字天然等宽，方便逐列对齐。Bender 的等宽数字（`tnum`）适合 HUD 读数。它在 14px 及以下的常规字重下笔画偏细，斜杠 `0` 在密集表格中不易扫读。即使把带 `.ak-num` 等展示类的数字放进表格，也会由 `arknights/table-numerals.css` 自动兜底回正文字体。详见[字体与排版 · Bender 字体的使用边界](/foundations/typography#bender-字体的使用边界)。

## 修饰类与横向滚动

以下修饰类可直接叠加写在 `class="wikitable …"` 中：

| 类名 | 效果 | 适用场景 |
|---|---|---|
| `ak-striped` | 斑马纹（偶数行浅底） | 行数较多的列表页、一览表 |
| `ak-hover` | 鼠标悬停行高亮（`--ak-bg-hover`） | **仅用于「一行一条记录」的数据表**；属性键值表、导航总览表或含 `rowspan` 的表格同行单元格彼此独立，整行高亮反而容易误导，因此默认不开启 |
| `ak-compact` | 紧凑内边距（`.25em .5em`） | 信息密集的数值对照表 |
| `ak-dense` | 12px 小字号 | 宽表或密集数据展示 |
| `ak-borderless` | 隐藏竖线，仅保留横线 | 偏轻量的材料表、清单表 |
| `ak-sticky-head` | 首行表头吸顶，滚动时紧贴页眉下沿 | 很长的纵向数据表 |
| `th.ak-th-accent` | 表头顶部增加 3px 青色强调条 | 需要突出表头的独立数据卡片 |

```html demo
<table class="wikitable ak-compact ak-borderless" style="width:100%">
<tr><th class="ak-th-accent">材料</th><th class="ak-th-accent">精英 1</th><th class="ak-th-accent">精英 2</th></tr>
<tr><td>龙门币</td><td class="num">30,000</td><td class="num">180,000</td></tr>
<tr><td>近卫芯片</td><td class="num">5</td><td class="num">—</td></tr>
<tr><td>近卫双芯片</td><td class="num">—</td><td class="num">4</td></tr>
</table>
```

::: tip 宽表滚动与折叠表格
- 桌面端遇到超宽表格时，可在外层包裹 `<div class="ak-table-scroll">` 实现横向滚动。
- 手机端（`≤ 639px`）下，`wikitable` 会自动转为可横向滚动的块级容器，无需手动包裹。详见[皮肤骨架 · 响应式](/chrome/responsive)。表格行内写了 `display:table` 时这条不生效，请删掉该写法，或照样包一层 `ak-table-scroll`。
- 可折叠表格在收起状态（`mw-collapsed`）下仅显示标题行，且会自动撑满原表格宽度，不会因标题文字较短而塌缩。
:::

::: details 实现细节：`th.ak-th-accent` 的色条绘制
在 `border-collapse: collapse` 的表格中，`border-image` 无法生效；如果直接写 3px 的 `border-top`，又会在转角处与 1px 竖线斜接出缺口。因此 `th.ak-th-accent` 是把 3px 青色条直接绘制在表头单元格内部，保持绝对直角。
:::

## 列数很多的表

横向滚动只解决「撑宽页面」，不解决「看不清」。表格宽度为 `100%` 而列数又多时，浏览器会先把每一列压到最窄。中文可以在任意两个字之间断行，表头于是变成一字一行，此时表格并没有超出容器，也就不会出现滚动条。十列以上的表建议同时做到三点：

- **单元格不折行**：让各列保持内容宽度，放不下时才在表内滚动。
- **名称列固定在左侧**：横滑之后仍能看出这一行是谁。
- **整表标题靠左**：跨列标题默认居中，窄屏上会落在可见范围之外。

```html demo
<div class="ak-table-scroll" style="max-width:360px"><table class="wikitable" style="width:100%;white-space:nowrap">
<tr><th colspan="9" style="text-align:left">敌方情报</th></tr>
<tr><th style="position:sticky;left:-1px;z-index:1">敌人</th><th>数量</th><th>地位级别</th><th>生命值</th><th>攻击力</th><th>防御力</th><th>法术抗性</th><th>攻击间隔</th><th>移动速度</th></tr>
<tr><td style="position:sticky;left:-1px;z-index:1;background:var(--ak-bg-surface)">源石虫</td><td class="num">12</td><td>普通</td><td class="num">550</td><td class="num">130</td><td class="num">0</td><td class="num">0</td><td class="num">1.7</td><td class="num">1</td></tr>
<tr><td style="position:sticky;left:-1px;z-index:1;background:var(--ak-bg-surface)">士兵</td><td class="num">8</td><td>普通</td><td class="num">1650</td><td class="num">200</td><td class="num">100</td><td class="num">0</td><td class="num">2</td><td class="num">1.1</td></tr>
</table></div>
```

`left` 写 `-1px` 是为了盖住合并边框露出的 1px。固定列必须自带不透明底色，否则滚动时会透出后面的数字。同一组样式在模板里应写进 TemplateStyles，不必逐格重复：

```css
.my-table > * > tr > th,
.my-table > * > tr > td { white-space: nowrap; }
.my-table > * > tr > :first-child { position: sticky; left: -1px; z-index: 1; }
.my-table > * > tr > td:first-child { background: var(--ak-bg-surface); }
@media print {
  .my-table > * > tr > th,
  .my-table > * > tr > td { white-space: normal; }
}
```

纸面无法滚动，打印时要放开换行。如果手机上需要逐项阅读而不是横向比较，改为一行一张卡片更合适。

## 其他表格与表单适配

- **Cargo 与核心数据表**：Cargo 扩展输出的 `.cargoTable` 以及 MediaWiki 核心特殊页面的 `table.mw-datatable`，都会自动沿用与 `wikitable` 一致的边框与表头样式。
- **正文容器外的 `wikitable`**：样式中已为 `.wikitable` 显式声明 `border-collapse`，确保像 `Special:Version` 这样由核心 PHP 直接渲染、不在 `.mw-parser-output` 内的表格也能正常合并边框，不会退化为带缝隙的 `separate` 框线。
- **表格内的表单元素**：放在表格单元格内的原生 `<input>`、`<select>` 与 `<button>`（例如属性计算器、筛选栏）会自动切换为 30px 紧凑高度，详见[表单控件 · 表格内的表单元素](/content/forms#表格内的表单元素)。

## CSS

<CssSelectors :files="['base/tables.css']" />
