# 字体与排版

PRTS Design 的排版核心是**中文优先、拉丁作点缀**：中文正文统一采用思源黑体（行高 `1.7`），保证百科长文阅读轻松；大写拉丁展示字体仅用于大标题旁饰、编号、独立数值与水印。

除等宽字体直接沿用系统默认外，Arknights 皮肤自托管了所有字族，确保不同设备看到的视觉效果保持一致。

## 字体家族

<TokenTable prefix="typography.font" sample="font" />

| 角色 | 皮肤自托管字体 | 说明 |
|---|---|---|
| **拉丁展示字** | Novecento Sans Wide（500 / 600 / 700 / 800） | 用于大号英文标题、编号与关卡码，默认启用大写等高数字（`lining-nums`） |
| **HUD 数值与标签** | Bender（400 / 700） | 游戏风格方形字，用于独立大号面板读数与小号大写标签 |
| **中文正文** | Noto Sans SC（思源黑体，可变字重） | 按 Google Fonts 切分为 101 个分片按需加载，常规页面仅加载用到的几片 |
| **压缩备选字** | Oswald（可变字重） | 展示字缺字或关闭自托管字体模块时的开源替补 |
| **标签备选字** | Chakra Petch（400–700） | Bender 缺字或关闭自托管字体模块时的方形字替补 |
| **等宽字体** | 系统自带（SF Mono / Menlo / Consolas 等） | 仅用于代码、编辑框与键帽，不额外加载网络字体，且不启用编程连字 |

::: details 关于字体子集、等高数字与自托管构建
- **ASCII 子集回退**：来自官网的 Novecento 800 与 Bender 为 ASCII 子集（不含 `·`、`»`、`—`、`×` 等符号），遇到非 ASCII 字符会自动逐字回退到风格相近的 Oswald 或 Chakra Petch。
- **大写等高数字**：Novecento 默认数字略矮于大写字母，因此使用 `--ak-font-display` 时需要配合 `font-variant-numeric: lining-nums`（内置的 `.ak-display`、`.ak-en`、关卡码等已自动附带）。如果自己写了 `font:` 简写属性，请把 `font-variant-numeric` 写在后面，以免被重置。
- **构建脚本**：皮肤中的 `fonts.css` 与字体文件由 `python3 scripts/fetch-fonts.py` 生成。MediaWiki 中字体拆为独立的 `skins.arknights.fonts` 模块，低带宽场景可整体关闭，界面会平滑回退到系统字体。
:::

## 字号阶梯

<TokenTable prefix="typography.font-size" sample="size" />

### 移动端窄屏字号调整（≤ 639px）

在手机等窄屏设备上，系统只对**大标题档位**统一收紧一档，正文与小字保持不变：

- **收紧标题**：`display-xl`（40px）、`display`（32px）、`h1`（26px）、`h2`（22px）、`h3`（18px）同步下调，层级比例依然清晰。所有调整已内置在变量中，组件只需正常写 `var(--ak-fs-h1)`，无需重复写媒体查询。
- **正文保持 16px**：手机阅读距离更近，16px 清晰易读；同时能避免 iOS 聚焦小于 16px 输入框时触发页面自动放大。
- **小字保持 14px / 12px**：表格和卡片中的 14px 与 12px 是页面字数最多的档位，继续缩小会跌破中文清晰阅读的下限。

### Windows 低分屏清晰度适配

在 100% / 125% 缩放的普通非高清屏（`< 1.5dppx`）下，像素密度有限，系统自动做了三项针对性优化（高分屏和手机不受影响）：

1. **正文优先使用微软雅黑**：网络切片版的 Noto Sans SC 缺少微调指令（hinting），在低分屏小字下略显发虚，因此低分屏下将 `Microsoft YaHei` 提到 `--ak-font-body` 首位。
2. **修补官网字体的 `gasp` 表**：拉取 Novecento 800 与 Bender 时自动补全 `gasp` 表，消除 Windows Chrome 下 20px 以下数字边缘的锯齿。
3. **中文小字下限锁在 12px**：低分屏下 `--ak-fs-overline` 从 11px 提升到 12px；组件里可能出现中文的 9–10px 极小文字统一写作 `max(设计字号, var(--ak-fs-cjk-min))`，避免低分屏糊字。纯拉丁字母或数字（如键帽、英文副标）不受此限。

<TokenTable prefix="typography.legibility" />

## 行高与字距

<TokenTable prefix="typography.line-height" />
<TokenTable prefix="typography.tracking" />

## 字阶预览

```html demo
<div style="display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:14px 20px;align-items:baseline">
  <span class="ak-fs-xs ak-fg-muted">display-xl · 56/1.05</span><div class="ak-display ak-display--xl">ARKNIGHTS</div>
  <span class="ak-fs-xs ak-fg-muted">display · 40/1.05</span><div class="ak-display">OPERATOR<span class="ak-fg-muted"> / 干员</span></div>
  <span class="ak-fs-xs ak-fg-muted">h1 · 32/1.2 · 800</span><div style="font-size:var(--ak-fs-h1);font-weight:800;line-height:1.2">页面标题 · 干员「陈」</div>
  <span class="ak-fs-xs ak-fg-muted">h2 · 24/1.25 · 700</span><div style="font-size:var(--ak-fs-h2);font-weight:700">章节标题 · 技能与天赋</div>
  <span class="ak-fs-xs ak-fg-muted">h3 · 20/1.25 · 700</span><div style="font-size:var(--ak-fs-h3);font-weight:700">小节标题 · 精英化材料</div>
  <span class="ak-fs-xs ak-fg-muted">body · 16/1.7</span><div>正文：龙门近卫局特别督察组组长陈，正依合约前来协助罗德岛的任务。生气的时候很可怕，平常也最好别惹她。</div>
  <span class="ak-fs-xs ak-fg-muted">body-sm · 14/1.6</span><div class="ak-fs-sm">辅助正文：用于表格、卡片描述、图注。行高 1.6，中文最小 12px。</div>
  <span class="ak-fs-xs ak-fg-muted">overline · 11 · .14em</span><div class="ak-overline">Section · 干员档案 · Operator Files</div>
  <span class="ak-fs-xs ak-fg-muted">mono · 系统等宽</span><div><code>{{干员|陈|稀有度=6}}</code></div>
</div>
```

## Bender 字体的使用边界

自托管的 Bender 默认使用比例数字。`scripts/fetch-fonts.py` 为两个字重合成了 `tnum`，HUD、倒计时和时钟可用 `font-variant-numeric: tabular-nums` 让每个数字都占 `1ch`。**表格数字统一使用正文字体**，因为 Bender 在 14px 及以下的常规字重下笔画偏细，斜杠 `0` 在密集的数字列中不易扫读。

- **适合使用 Bender**：独立出现的粗体或大号数值与标签，例如属性面板大读数（`.ak-attr__value`）、统计数字（`.ak-stat__value`）、等级（`.ak-level`）、倒计时、SP 标签、关卡码、稀有度标签以及眉题小字。
- **禁止使用 Bender**：所有表格数字列、目录编号、引用角标、diff 行号、分页页码、时间戳与计数徽标。这些场景一律使用**正文字体 + `tabular-nums`**（思源黑体的数字天然等宽，列对齐整齐）。

即使在表格单元格中误用了 `.ak-num`、`.ak-code-id`、`.ak-item__count` 等类，样式表（`arknights/table-numerals.css`）也会自动将其回退为正文字体。

```html demo
<div class="ak-flex-col ak-gap-3">
  <div class="ak-num" style="font-size:28px">HP 2880 · ATK 610 · DEF 352 · RES 0</div>
  <div class="ak-fs-sm" style="font-variant-numeric:tabular-nums">生命 <b>1684</b> → <b>2188</b> → <b>2880</b> · 攻击 361 → 469 → 610 · 防御 221 → 288 → 352<span class="ak-fg-muted ak-fs-xs">（表格与行内连续数值一律使用正文字体以保证对齐）</span></div>
</div>
```

## 双语标题与拉丁装饰字

中文标题永远是主体，大写英文只作辅助装饰（灰色、展示字）。纯排版可使用 `.ak-bilingual`，带左侧色条的区块标题请使用 [区块标题 Heading](/components/heading)。

**使用节制：每页最多一两处，不要成排堆砌。**

英文副标适合给整个页面或专题页头定调（如 [Hero](/arknights/hero) 或大号专题标题）。在首页、干员页、一览页等高信息密度页面中，成组出现的章节标题、面板标题和卡片眉题**只写中文**——给十几个标题逐个配英文装饰字只会变成视觉噪音。

当英文本身属于有效信息（如干员外文名、编号、关卡码、`Chapter 08`）时正常显示即可；如果需要照顾海外读者的界面导航，应像首页那样根据浏览器语言做单语切换（详见[首页 · 双语标签](/patterns/home#双语标签)），而不是中英并排重复写两遍。

```html demo
<div class="ak-flex ak-gap-6 ak-wrap ak-items-center">
  <div class="ak-bilingual" style="font-size:28px"><span class="ak-bilingual__cn">干员档案</span><span class="ak-bilingual__en">Operator Files</span></div>
  <div class="ak-heading ak-m-0"><h3 class="ak-heading__title" style="border:0;padding:0;margin:0">技能</h3><span class="ak-heading__en">Skills</span></div>
  <div class="ak-heading ak-heading--stack ak-m-0"><span class="ak-heading__en">Chapter 08</span><h3 class="ak-heading__title" style="border:0;padding:0;margin:0">怒号光明</h3></div>
</div>
```

常用拉丁装饰字样式一览：

```html demo
<div class="ak-flex-col ak-gap-3">
  <div><span class="ak-display" style="font-size:40px">RHODES ISLAND</span></div>
  <div class="ak-bilingual"><span>干员档案</span><span class="ak-en">OPERATOR FILES</span></div>
  <div class="ak-flex ak-gap-4 ak-items-center"><span class="ak-overline">Overline 小标签</span><span class="ak-num ak-fs-h3">2,880</span><span class="ak-code-id">LM04 // CHEN</span><span class="ak-stage-code">1-7</span><span class="ak-stage-code ak-stage-code--hard">H8-4</span></div>
</div>
```
