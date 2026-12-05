# 方舟装饰元素

《明日方舟》界面最具辨识度的，是一组可以自由叠加在容器上的几何装饰：强调色条、45° 斜纹、半调网点、角标三角、黑白反色、大写拉丁字以及白色线稿图标。

所有装饰均为纯 CSS 工具类（源码位于 `packages/css/src/decor/`），可以按需叠加到任意元素上。装饰层面同样遵守「不做切角和斜带」的准则；关于源石菱形的使用范围见[设计理念 · 菱形：源石母题](/foundations/principles#菱形-源石母题)。

| 类名与修饰 | 效果说明 | 视觉参考 |
|---|---|---|
| `.ak-stripes`（`--strong` / `--warning` / `--danger` / `--hazard`）、`.ak-stripe-bar`、`.ak-stripe-edge` | 45° 斜纹底纹或斜纹条，用于危险、施工、禁用或分隔 | 游戏 `btn_done`、确认按钮 |
| `.ak-halftone`（`--l` / `--full`）、`.ak-halftone-fade`、`.ak-blue-band` | 半调网点渐隐与蓝色游戏风格标题条 | 游戏开服活动标题底图 |
| `.ak-bg-grid`、`.ak-bg-dots`、`.ak-bg-diag`、`.ak-scanlines` | 网格、点阵、细斜线与扫描线底纹 | PRTS 终端界面 |
| `.ak-corner`（`--tr` / `--yellow` / `--red` / `--lg`） | 角标小三角（带文字的角标请直接叠放矩形 `.ak-tag`） | 官网右上角标、游戏选中角标 |
| `.ak-brackets` | 四角细线取景框（建议仅用于图片） | 档案取景框 |
| `.ak-en`、`.ak-display`、`.ak-overline`、`.ak-num`、`.ak-code-id`、`.ak-watermark`、`.ak-bilingual` | 拉丁展示字与排版辅助类（详见[字体与排版](/foundations/typography#双语标题与拉丁装饰字)） | 官网排版 |
| `.ak-glyph`（`--keep` / `--white`）、`.ak-glyph-box` | 白色线稿图标适配（浅色主题自动反色；`--keep` / `--white` 强制保持白色） | 游戏职业与势力线稿 |
| `.ak-inverse` | 黑白反色高亮块 | 游戏 `btn_on` / `btn_off` |
| `.ak-chevrons` | 链接末尾双箭头 `»` | 游戏跳转箭头 |

## 色条与细框

「一侧粗色条 + 1px 细边框」是整个系统最常用的强调形式（用于消息框、代码块、面板头、模组卡片等）。

如果直接写 `border: 1px` 搭配 `border-left: 4px`，浏览器会把粗细边框的交界处切出一个 45° 小斜角，破坏直角语言。标准做法是用 `border-image` 保持严格的直角拼接：

```css
border: 1px solid var(--ak-border);
border-left-width: 4px;
border-image: linear-gradient(to right, var(--_c) 4px, var(--ak-border) 4px) 1 1 1 4;
/* 顶部色条同理：
border-top-width: 3px;
border-image: linear-gradient(var(--_c) 3px, var(--ak-border) 3px) 3 1 1 1; */
```

> 在合并边框（`border-collapse: collapse`）的表格单元格中 `border-image` 不生效，表头顶部色条请改用内阴影 `box-shadow: inset 0 3px 0 ...`（即 `.ak-th-accent` 的实现）。

```html demo
<div class="ak-message ak-message--accent ak-mb-2" style="padding:8px 12px">使用 border-image 实现粗色条与细边框的直角拼接</div>
<pre class="ak-mb-0" style="padding:8px 12px">代码块、提示框、面板头与模组卡均采用同一套直角拼接</pre>
```

## 斜纹 `.ak-stripes`

用于表示警示、危险、施工中、禁用态或醒目的区块分隔。

```html demo
<div class="ak-flex-col ak-gap-2">
  <div class="ak-stripes ak-stripes--hazard ak-stripe-bar"></div>
  <div class="ak-stripes ak-stripes--danger ak-stripe-bar"></div>
  <div class="ak-stripes ak-stripes--strong" style="height:28px;border:1px solid var(--ak-border)"></div>
</div>
```

## 半调网点 `.ak-halftone`

还原游戏内标题条与顶栏的渐隐网点底纹。

```html demo
<div class="ak-flex-col ak-gap-2">
  <div class="ak-blue-band ak-halftone"><span>公开招募</span><span class="ak-en ak-fs-xs" style="opacity:.8">RECRUIT</span></div>
  <div class="ak-halftone ak-inverse" style="padding:10px 14px;font-weight:700">终端 TERMINAL</div>
</div>
```

## 角标三角 `.ak-corner`

用于在卡片或容器角落标记选中、高亮或 UP 状态。

```html demo
<div class="ak-grid ak-grid-2 ak-gap-3">
  <div class="ak-corner ak-bg-surface-2" style="padding:12px">选中角标（左上）</div>
  <div class="ak-corner ak-corner--tr ak-corner--yellow ak-corner--lg ak-bg-surface-2" style="padding:12px">右上黄色角标（UP）</div>
</div>
```

## 白色线稿图标

游戏内职业、精英化、势力等图标素材均为白色透明底 PNG。给 `<img>` 添加 `.ak-glyph` 后，深色主题保持原样，浅色主题自动反色为深色（点击页面右上角切换明暗主题可查看效果）。

```html demo
<div class="ak-flex ak-gap-3 ak-items-center"><img class="ak-glyph" src="assets/profession/warrior.png" width="40" alt=""><img class="ak-glyph" src="assets/elite/elite_2_large.png" width="44" alt=""><span class="ak-glyph-box" style="width:44px;height:44px"><img class="ak-glyph" src="assets/profession/caster.png" width="34" alt=""></span><img class="ak-glyph" src="assets/camp/lgd.png" width="44" alt=""></div>
```

## 黑白反色 `.ak-inverse`

依靠明度反色而非高饱和彩色来突出主要操作，呼应游戏内按钮的激活状态。

```html demo
<div class="ak-flex ak-gap-2"><span class="ak-inverse" style="padding:8px 16px;font-weight:700">开始行动</span><span class="ak-bg-surface-2" style="padding:8px 16px;border:1px solid var(--ak-border-strong)">取消</span></div>
```

## 终端底纹、取景框与水印

```html demo
<div class="ak-grid ak-grid-3 ak-gap-3">
  <div class="ak-bg-grid" style="height:72px;border:1px solid var(--ak-border)"></div>
  <div class="ak-bg-dots" style="height:72px;border:1px solid var(--ak-border)"></div>
  <div class="ak-brackets" style="height:72px;border:1px solid var(--ak-border)"></div>
  <div class="ak-relative" style="height:80px;overflow:hidden;border:1px solid var(--ak-border);grid-column:1/-1"><span class="ak-watermark">RHODES</span></div>
</div>
```

## 跳转箭头、编号与新闻横幅

```html demo
<div class="ak-flex-col ak-gap-3">
  <div class="ak-news"><span class="ak-news__label">Breaking News</span><span class="ak-news__text">「怒号光明」复刻开启 · 新干员「维什戴尔」限时寻访 · <a href="#">查看活动一览</a></span></div>
  <div class="ak-flex ak-gap-3 ak-wrap ak-items-center"><a class="ak-chevrons" href="#">查看全部干员</a><span class="ak-code-id">Chapter 08 // Roaring Flare</span></div>
</div>
```
