---
title: 干员页样例（陈）
---

# 干员页样例（陈）

本页 1:1 复现 prts.wiki 现网「陈」页面的全部 19 个章节。接入新皮肤时**干员页 Wikitext 一字不改、章节一节不少**，改造集中在各模板输出的 HTML 结构上；顶部的立绘展示模块（`CharinfoV2` Widget）先保持原样运行，其余章节全部映射为 PRTS Design 组件。

- **源文件与构建**：`preview/_src/pages/operator.html`，运行 `python3 scripts/build-preview.py` 生成预览页。
- **演示参数**：在预览页地址栏附加 `?spine=char_4104_coldst` 可切换其他干员模型，附加 `?spine=enemy_1265_durcar` 可预览含 31 个模型分支的敌人（自走车）。

<PageFrame page="operator.html" />

## 页面与皮肤的分工

- **皮肤层**：干员页不需要特殊的皮肤页面级规则，标题、动作簇与右侧目录照常工作（目录自动收集 19 个 `h2` 章节及技能、模组等 `h3` 子节）。
- **页面层**：
  - 模板专属排布样式（`.op-*`）归属各自模板的 TemplateStyles（如 `Template:异格干员/styles.css`、`Template:属性/styles.css`、`Template:人员档案/styles.css` 与语音记录样式），预览页汇总在页内 `<style>` 中。
  - 干员模型样式（`.sv-*`）归属 `SpineViewer` 小工具自带样式表。
  - 属性计算器（`Widget:PropertyCalc`）与语音记录（VoiceTable，音频直连 `torappu.prts.wiki`）在预览页中由本地演示脚本模拟交互；顶部立绘舞台直接运行现网 `CharinfoV2` 的真实脚本，预览脚本仅补充计算容器缩放系数。

## 章节流向与核心排版调整

整页保留现网全部 19 节内容，依次为：

> 异格一览 `.op-alter` → **干员信息**（现网 `CharinfoV2`）→ 特性 `.ak-kv--boxed` → 获得方式 `.ak-kv--inline` → 属性（计算器 + 模组选择 + 四档属性表）→ 攻击范围 ×3 → 天赋（潜能 / 算法开关）→ 潜能提升 → 技能 ×3 → 后勤技能 → 精英化材料 → 技能升级与专精材料 → 模组 ×3 → 相关道具 → 干员档案 → 语音记录 → 干员密录 → 悖论模拟 → 干员异格任务（存档）→ 干员模型（[SpineViewer](#干员模型)）→ 引用与导航箱

相比现网做了两项重点信息整理：

- **立绘舞台下方不再重复放置身份信息表**：代号、星级、职业、分支、位置、标签、画师、CV 与时装均已在舞台 HUD 中完整展示（移动端样式同样保留这些字段），所属势力则位于「属性」章节表脚，不再在舞台下重复罗列键值表。（若生产环境关注无 JS 或爬虫可读性，可由模板额外输出 `visually-hidden` 文本。）
- **部署类参数并入四档属性表**：部署费用、阻挡数、攻击间隔、再部署时间在游戏数据中同样随精英阶段变化，与生命、攻击、防御、法抗同属一个时间轴。将其紧跟四维排入同一张四档表，不再拆成两张表；「所属势力 / 隐藏势力」两项以 `.ak-kv--inline` 放在表脚。

## 现网模板对照

| 现网模板（Wikitext → 原输出） | 新组件结构 | 说明 |
|---|---|---|
| <code v-pre>{{异格干员}}</code> → `.alter-operator-list` | `.op-alter`：黑标「异格一览」+ 原型 / 异格 [`.ak-op-card--sm`](/arknights/op-card)（当前页 `.is-current`）+ `<details>` 说明 | 原弹窗说明改为就地折叠展开 |
| <code v-pre>{{CharinfoV2}}</code> → <code v-pre>{{#widget:charinfoV2}}</code> | **原样保留**：DOM、双端 CSS/JS 与模板内联参数不变，仅补充四条兼容适配样式 | 详见[顶部舞台：CharinfoV2 兼容接入](#顶部舞台-charinfov2-兼容接入) |
| <code v-pre>{{干员获得方式}}</code> → 提示框 + wikitable | [`.ak-cbox--tip`](/components/cbox)（先提示后表）+ [`dl.ak-kv--inline`](/arknights/kv) | 获得方式值使用中性 `.ak-tag`，避免滥用强调黄 |
| <code v-pre>{{属性}}</code> → `Widget:CharEquipSelector` + 附加表 + 四档表 + `Widget:PropertyCalc` | `.op-calc`（[`.ak-phase-tabs`](/arknights/phase-tabs) + 原生 `<input>` / `<select>` + [`.ak-attrs`](/arknights/attrs) 读数）+ `wikitable.ak-compact`（四维 + 部署四项）+ `dl.ak-kv--inline`（势力表脚） | 计算器与模组选择合为一体；切换潜能时联动点亮「潜能提升」对应格 |
| <code v-pre>{{干员攻击范围}}</code> → 三格 wikitable | `.op-ranges > .ak-range` ×3（精英零 / 一 / 二），见[攻击范围](/arknights/range) | |
| <code v-pre>{{天赋列表3}}</code> → wikitable + `Widget:Passages switch` | [`table.ak-talent-table`](/arknights/talent-table)：潜能开关 `.is-pot` + 算法开关 `.is-calc`（露出 `.ak-calc--add / --mul / --fadd / --fmul` 标记与 `tfoot` 图例） | 对应现网「潜能 / 算法」双复选框 |
| <code v-pre>{{潜能提升}}</code> → 五格 wikitable | [`.ak-pot-list > .ak-pot`](/arknights/pot-list)（图标 + 小标 + 效果，`.is-on` 与属性面板联动） | |
| <code v-pre>{{技能}}</code> ×3 → 表头 + 全等级表 + 备注 | [`.ak-skill-sheet`](/arknights/skill-sheet)：表头（图标 / 名称 + 日英名 / SP 芯片 / 开放阶段 / 小号范围 `.ak-range--sm`）+ `.ak-skill-table`（1–7 + 专精 Ⅰ–Ⅲ）+ `__note` | <code v-pre>{{术语}}</code> 与 <code v-pre>{{异常效果}}</code> 弹窗统一改用 `.ak-rt-term.ak-tip--wide` 宽提示 |
| <code v-pre>{{后勤技能}}</code> → wikitable | `wikitable.ak-compact` + `.ak-elite` + 图标位 `.ak-glyph-box` | 现网技能图标来自 Cargo，预览页使用线稿占位 |
| <code v-pre>{{精英化材料}}</code> · <code v-pre>{{技能升级材料}}</code> → wikitable | [`.ak-materials`](/arknights/materials)（`__divider` 标示「达到精英阶段 1 后解锁」）+ 专精对比 `wikitable` | 图标复用现网合成图 `道具_带框_<名>.png`，<code v-pre>{{道具图标}}</code> 仅替换外壳为 `.ak-item` + `.ak-item__count` |
| <code v-pre>{{模组}}</code> ×N → `.equiptemplate` | [`.ak-module[data-color]`](/arknights/module)：型号块 + 名称 + 基础信息（故事默认 5 行可滚，勾选「全文阅读」展开）+ 三阶段效果 + 解锁任务与材料圆章；原型证章复用同款卡片但不带 `data-color` | `类型颜色` 对应 `data-color`；<code v-pre>{{修正}}</code> 对应 `.template-fix-mark` + `<references group=注>` |
| <code v-pre>{{相关道具}}</code> → wikitable | `wikitable.ak-compact` + `.ak-item` | |
| <code v-pre>{{人员档案}}</code> → 折叠表 + 未获得时档案 | `.op-files` 默认收起的 `.ak-panel--collapsible`（内含 9 段首尾相接的 `.ak-dossier`，正文保持原文 `<p>` 不拆表）+ 未获得时档案 `.ak-archive`（含 `.ak-stage-code`），见[档案](/arknights/dossier) | 9 段档案全量保留在 DOM 中 |
| <code v-pre>{{:xx/语音记录}}</code>（VoiceTable） | 默认收起的 `.ak-panel--collapsible`（下载提示框置于面板外），内含 `.ak-voice-toolbar` 双排 `.ak-voice-langs`（**文本** `.ak-chip` 多选 + **语种**单选带 CV 名）+ 38 条 [`.ak-voice-list > .ak-voice`](/arknights/voice)（`data-cn/jp/en/kr/yue`） | 文本选几种显示几行，语种仅切换音频；下载按钮 `.ak-voice__download` 仅在独立的 `/语音记录` 页显示 |
| <code v-pre>{{干员密录}}</code> · <code v-pre>{{悖论模拟}}</code> → 折叠 wikitable | [`.ak-archive`](/arknights/archive)：头部（kicker + 标题 + `.ak-elite` / `.ak-trust`）+ 文案正文 + 页脚（阅读密录 / `.ak-stage` / 首通奖励 `.ak-item`） | |
| <code v-pre>{{干员异格任务}}</code> → cbox + wikitable | `.ak-cbox--warning`（已删除存档，`i-trash` 图标）+ `wikitable.ak-compact` + `.ak-item-list` + `.ak-chevrons` | |
| <code v-pre>{{spineId}}</code>（SpineViewer） | `.sv`：选择条（时装 `.ak-chip` + 模型 `.ak-select`）+ 舞台 + 动作列表 + 时间轴与导出栏 | 详见[干员模型](#干员模型)；未载入时只显示「载入模型」`.ak-btn--primary` |
| <code v-pre>{{干员导航}}</code> | `.navbox`（见[分类栏与杂项](/content/catlinks#工具类)） | |

## 顶部舞台：CharinfoV2 兼容接入

<code v-pre>{{#widget:charinfoV2}}</code> 输出的 DOM、内联参数（`char_info`、`charimg_params`、`charskin_params`、`back_list` 等）、双端样式表（`charinfo_*.min.css`，600px 切换）以及脚本和字体（`charinfo_*.min.js`、`charId*.js`、`charVoice*.js`、crypto-js、`charname`）均**原样运行**。

立绘、场景、图标、BGM 与语音仍在运行时从 `media / static / torappu.prts.wiki` 加载。为了让旧 Widget 平滑贴合新皮肤，只需补充四条**兼容适配样式**（预览页写在页内 `<style>` 中，生产环境放入 Widget 样式表或站点样式）：

1. **按正文列宽等比缩放**：桌面版舞台固定 1024×576px 且不自适应。正文列更窄时，脚本按列宽计算比例并通过 `zoom: var(--op-stage-zoom)` 缩放。
   - 不用 `transform` 是因为 Widget 的全屏查看依赖 `position: fixed`，`transform` 会破坏其包含块；同时配合 `:has(> .charinfo-wrapper[style*="fixed"]) { zoom: 1 }` 确保全屏恢复原尺寸。
2. **提升全屏与立绘查看层级**：将全屏层与移动端「查看立绘」层的 `z-index` 抬高到 `--ak-z-modal` 之上（Widget 原内联的 `999` 仅针对旧 Vector 皮肤）。
3. **固定舞台行高**：给舞台容器显式设置 `line-height: 1.6`（与旧 Vector 一致），避免新皮肤 `1.7` 的正文行高撑高画师面板与语音气泡。
4. **修补 601–690px 宽度临界区**：Widget 的样式表按**视口宽 600px** 切换桌面/移动版，但脚本按**正文容器 `#mw-content-text` 宽度 < 600px** 判定移动端。
   - 视口 601–690px 之间桌面样式已生效、正文列宽仍不足 600px，脚本会误给 1024px 桌面舞台套上移动端缩放（`transform: scale(正文宽 / 600)` + 内联宽高）导致严重溢出。
   - 兼容方案是在 `@media (min-width: 601px)` 中用 `!important` 覆盖内联宽高与 `transform`，交由页面脚本统一按桌面版缩放；彻底根治则需将 Widget 脚本判断改为 `matchMedia('(max-width: 600px)')`。

::: details 预览快照、DOM 嵌套与已知细节
- **静态快照**：预览页将现网 `charinfo` 静态文件固定版本保存至 `preview/vendor/charinfo/`（由 `scripts/fetch-charinfo.py` 抓取，具体微小修改记录于目录内 `NOTICE.md`）。脚本通过 `RLQ.push(['jquery', fn])` 等待 jQuery，MediaWiki 中由 ResourceLoader 处理，预览页内置 jQuery 3.7.1 与轻量 `RLQ` 模拟。
- **保留 MediaWiki 双层容器**：Widget 移动端在加载时一次性测量祖父元素（`#mw-content-text`）宽度计算缩放（不响应 resize），视口 ≤ 600px 时皮肤不介入。预览骨架因此严格保留 `#mw-content-text.mw-body-content > .mw-parser-output` 两层嵌套——若合并为一层，脚本会测到含内边距的 `.ak-body`，导致移动端舞台比正文宽出 24px。
- **看图模式拖拽**：在非全屏 `zoom` 缩放状态下，看图模式的滚轮缩放与拖拽因 `getBoundingClientRect` 与 `offsetWidth` 存在比例差，手感会偏移一个缩放系数；切入全屏后 `zoom` 归 `1`，不受影响。
:::

::: details 换皮草案（暂未接入）
`packages/css/src/charinfo.css` 是一份针对同套 DOM 的深色玻璃 HUD 换皮草案（直角、青色选中条、思源黑体 900 名字牌、右侧滑入抽屉、按容器宽度 `transform: scale(var(--charinfo-scale))` 缩放，≤ 639px 仅留页签与名字牌），目前尚未纳入 `index.css` 与 `skin.json`。

后续如需接入，需要同步改造 Widget 脚本的三处逻辑：窗口缩放时仅设置 `--charinfo-scale`；选中态从切换蓝色图标与内联颜色改为切换 `.is-active`；面板与抽屉开合从修改内联 `height` / `right` / `opacity` 改为切换 `.is-open` / `.is-show` / `.is-watch`。
:::

## 干员模型

页面最后一节对应现网的 `SpineViewer`（`prts-widgets` 的 `src/widgets/SpineViewer/`）。运行时、模型地址与 `meta.json` 结构均与现网一致，预览页直接从 `torappu.prts.wiki` 拉取真实模型播放。初始仅显示一枚「载入模型」主按钮（`.ak-btn--primary`），点击后再按需下载运行时与模型数据，加载失败时在按钮旁显示红色错误提示。

整体版式按「**选择条 → 舞台 + 动作列表 → 时间轴与导出**」自上而下组织，替代现网将所有下拉与滑杆堆在 300×300 小画布左侧的旧卡片布局。

### 选择条

- 左侧为时装[筛选芯片](/components/chip)，紧随其后为模型[下拉选择](/components/select)（干员固定顺序为正面 / 背面 / 基建，宽度随最长选项自适应，窄屏自动整栏换行）。
- 统一采用下拉而非按钮组，是因为同一小工具也服务于敌人页——部分敌人拥有数十套模型（如自走车 31 个）或较长名称，按钮组极易在窄列和移动端撑破版面。
- 切换时装或模型时自动沿用同名动作（无同名则回到待机），且保持当前速度、循环、朝向与背景不变。

### 舞台与视图控制

- **取景框与自动取景**：正方形画布随正文列宽自适应（最大 560px，按设备像素比渲染），边长对应 1000 骨骼单位（100% 缩放即 1:1 对应现网 1000×1000 导出画幅）。全屏放大或横屏非正方形时明确标出导出取景框并压暗框外。
  - 载入或切换动作时自动将脚底置于水平正中、纵向 80% 处，并按当前动作（含同招式连段）可见附件的包围盒自动平移或缩放防裁切；手动拖拽或缩放后停止自动取景，双击画布可复位。
- **防滚动劫持交互**：鼠标拖拽平移；**按住 Ctrl / ⌘ 加滚轮缩放**（触控板与双指捏合同效），普通滚轮留给页面正常滚动，解决现网滚到模型区页面被卡死的问题。全屏放大后滚轮直接缩放；移动端同样在放大后接管手势，常态下保留竖向页面滚动。
- **背景与取色面板**：未手动指定时自动跟随页面主题切换深浅（实时感知 `color-scheme`，切换主题无需刷新；非 Arknights 皮肤默认浅色）。右下角可切换深 / 浅 / 透明 / 自定义；自定义采用基于 [`.ak-popover`](/components/tooltip) 的内置取色面板（含饱和度/明度平面、色相条、十六进制输入及绿幕/品红等 8 个预设），避免原生 `<input type="color">` 在不同系统外观不一致。
- **右上角工具与快捷键**：提供翻转朝向、网格线（联动地面基准线）、复位视图与全屏放大四个工具。放大模式优先通过 Popover API 提升至顶层（不支持的旧浏览器自动临时隐藏旧皮肤侧栏与回顶按钮），按 `Esc` 退出。
  - 舞台聚焦后的键盘快捷键：`空格` 播放 / 暂停、`←` `→` 逐帧步进、`F` 翻转、`G` 网格线、`0` 复位（导出期间禁用）。
  - 仅在播放中且舞台处于视口内时执行逐帧重绘，降低后台开销。

### 动作列表

- 排列在舞台右侧并与舞台等高，点击即播；默认播放待机动作（战斗 `Idle` / 基建 `Relax`），循环默认关闭（播完停在尾帧）。
- 每行使用 `role="button"` 的 `<div>` 而非 `<button>`，支持鼠标拖选复制动作名称以便编写 Wikitext，拖选或双击选词不会误触发播放。
- 动作超过 8 个时按「入场 / 待机 / 攻击 / 技能 / 其它」分组，组内将同一招式的 `Begin → Loop → End` 按出招顺序排列；仅对游戏代码里明确命名的标准动作附中文注释，不对干员自取的技能名做猜测。
- 行尾标出逻辑帧数（30 帧 / 秒）；包含攻击判定（`OnAttack`）的动作额外以黄色菱形标出判定次数，悬停或聚焦该数字通过视口定位的 [`.ak-tooltip`](/components/tooltip) 列出具体判定帧号（替代现网藏在信息气泡中的「模型动画数据」表）。

### 时间轴与导出

- **事件帧可视化**：时间轴支持拖拽并吸附至整帧，右侧显示「当前帧 / 总帧数 · 秒」。骨骼数据中的事件直接标在时间轴上：`OnAttack` 显示为黄色菱形，其余事件（`OnStart`、`OnPlayAudio`、`OnAttackFinished`）显示为细竖线，悬停可查帧号；播放头扫过攻击判定帧时，舞台左上角同步闪光提示，无需人工逐帧数前摇。
- **播放控制**：支持播放 / 暂停、上一帧 / 下一帧、循环、连播（自动续播同一招式的下一段，末段播完回到首段）以及 `×0.1`–`×2` 变速。
- **多格式导出**：所有导出均只截取取景框范围，保留当前背景、速度与循环设置：
  - **PNG**：当前帧，1000 × 1000；
  - **WebM**：当前动作播一遍，1000 × 1000；
  - **GIF / GIF 2x**：500 × 500 与 1000 × 1000（后者体积约 3 倍）。
- **GIF 透明底提示**：GIF 格式仅支持 1 位透明度（全透明或不透明，半透明光效边缘会出现锯齿或消失）。当背景选择「透明」时，导出按钮下方会显示一行警示说明，但仍允许用户导出。

::: details SpineViewer 运行时快照与实现细节
- **本地快照**：Spine 运行时快照位于 `preview/vendor/spine/`（`node scripts/fetch-spine.ts`）；GIF 编码库 `gifenc` 快照位于 `preview/vendor/gifenc/`（`node scripts/fetch-gifenc.ts`，点击导出时才按需加载）。
- **无状态姿态采样**：不同于现网通过 `AnimationState` 推进时间，本实现每帧从初始姿态起直接套用 `t` 时刻姿态（`Animation.apply` + `MixBlend.setup`）。同一时刻姿态恒定，支持任意拖拽、逐帧倒退，且彻底避免多圈循环的旋转累加问题（同时保留 `RotateTimeline` 在 ±180° 处的 `Math.fround` 修补）。
- **GIF 逐帧编码**：采用逐帧绘制并读回像素的方式编码而非录屏，均匀采样关键帧生成全片共用的 256 色调色板以防闪烁；帧延迟以厘秒累计取整（30fps 对应 `3, 4, 3…` 保证总时长不漂移），高速播放时若单帧不足 2 厘秒则自动隔帧采样。导出期间显示遮罩进度，完成后恢复至导出前的帧。
- **游戏概念对照**：
  - 模型类型：正面/背面/基建对应 `CharacterAnimator` 的 `front`/`back` 与基建 `VCharacter`（`UICharSpineHolder.SpineType` 仅含 `BATTLE` / `BUILDING`）。
  - 动作与播放：动作中文注来自战斗 `AnimationConsts` 与基建 `VCharacter` 状态机，连段排序参考 `BEGIN_ANIM_KEY` / `END_ANIM_KEY`；朝向对应 `faceSign`，脚底落脚点对应 `Shadow`；三种播法对应 `PlayAnimOption.LOOP` / `PLAY_ONCE` / `STOP`。
:::
