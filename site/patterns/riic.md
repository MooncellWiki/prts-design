---
title: 后勤技能一览
---

# 后勤技能一览

本页将 prts.wiki 现网[后勤技能一览](https://prts.wiki/w/%E5%90%8E%E5%8B%A4%E6%8A%80%E8%83%BD%E4%B8%80%E8%A7%88)重构为与[干员一览](/patterns/operators)一致的筛选浏览页。整体按 **顶部提示 → 五行筛选 → 工具条（搜索 / 排序 / 视图切换）→ 结果栏（计数 / 已选条件 / 复制链接 / 分页）→ 结果区** 组织。

现网页面并非小工具，而是由 <code v-pre>{{后勤技能信息/store}}</code> 查询 Cargo 生成的 10 张默认折叠表格（720 行、929 个「干员 × 技能」条目），缺乏筛选和搜索。新版直接对接游戏 `building_data` 数据，补全了设施与技能次序、作用对象、效率值、设施专属色和精英阶段升级替换链，并新增按干员浏览的「干员视图」。

- **源文件与构建**：`preview/_src/pages/riic.html`，运行 `python3 scripts/build-preview.py` 生成预览页。
- **数据与素材**：快照位于 `preview/vendor/riic/data.js`（763 条技能、432 位干员，可用 `python3 scripts/build-riic-data.py --gamedata <torappu 解包的 gamedata 目录>` 重新生成）；技能图标与干员头像运行时取自 `torappu.prts.wiki`，10 张设施白色线稿位于 `preview/assets/building/`。

<PageFrame page="riic.html" />

## 页面与皮肤的分工

- **页面层**：开头的「中间产物说明」沿用正文里的 <code v-pre>{{参阅}}</code>（<code v-pre>{{Cbox2}}</code>），不归小工具管理。
- **Widget 层**：其余筛选与结果区域均由小工具挂载至 `#root` 渲染。生产环境由 `prts-widgets` 使用 `@mooncellwiki/prts-design-vue` 输出同等结构（通用组件用 `.ak-*`，页面专属排布 `.rs-*` 放小工具样式表），数据可由后端注入或前端直接读取 gamedata JSON；预览页由本地演示脚本模拟。根节点标注 `ak-not-prose`。
- **皮肤层**：原先 10 个设施章节已转为筛选芯片与结果吸顶分组，不再需要右侧目录，皮肤自动采用无目录宽布局（详见[干员一览 · 页面与皮肤的分工](/patterns/operators#页面与皮肤的分工)）。

## 筛选与搜索

五行筛选遵循[干员一览](/patterns/operators#筛选)的统一交互（行内「或」、行间「且」、行标签左缘青条、无结果项淡化 `.is-empty`、已选条件在结果栏汇总、移动端收起为「筛选」按钮）：

- **设施**：10 个基建设施，芯片带游戏原版白色线稿图标（CSS `mask` 着设施专属色，选中后自动跟随文字反色）。
- **作用对象（按需展开）**：仅在选中制造站、加工站或训练室时出现，按设施分段（对应制造产物、加工材料类别与训练职业）。条件**仅约束所属设施的技能**——例如同时选中制造站和加工站再点「贵金属」，不会误筛掉加工站技能。
- **解锁阶段**：精英零 / 精英零 30 级 / 精英一 / 精英二，配精英化图标。
- **干员稀有度 / 干员职业**：写法同干员一览（星级数字、职业线稿）。
- **持有干员联动淡化**：后三行条件作用于持有干员——只要一条技能至少有一位持有者满足条件就会保留；不符合条件的持有干员自动淡化显示（`.is-dim`，悬停恢复清晰）并排到后方，方便读者同时看清「这条技能还有谁拥有」。
- **全文搜索高亮**：同时检索技能名、描述（含术语释义）与持有干员名，命中片段以 `<mark>` 实时高亮（仅替换文本节点，不破坏内部标签结构）。

## 排序与结果展示

结果栏条数随当前视图切换：技能视图统计技能数（`共 763 条技能` / `n / 763 条技能`），干员视图统计干员人数。

- **排序**：采用「排序项下拉 + 升降序按钮」，支持**游戏顺序 / 效率 / 持有人数 / 技能名**。
  - 按「游戏顺序」排列时，结果自动按设施分组，每组带吸顶组头（设施线稿 + 中文名 + 英文代号 + 本组计数 + 左缘设施色条）；切换其他排序时取消分组，每行自带设施名称。
  - 按「效率」排序依据游戏内置效率值，并在技能行内标出「效率 N」。
- **技能视图（默认）**：一行一条技能，分为三段——左侧 48px 方砖（游戏技能名条底色 + 白色技能图标）‖ 中间名称、解锁条件、效率、升级替换关系（「精英二替换为 ×××」/「由 ××× 升级而来」）与富文本描述 ‖ 右侧持有干员头像。
  - 持有干员复用[干员卡](/arknights/op-card) `.ak-op-card--sm`（64px 纯头像，左上职业角标 + 右下星级角标），悬停或聚焦出纯 CSS [提示](/components/tooltip)显示名称、稀有度、职业与解锁条件。
  - **精英解锁条件移出头像**：避免 64px 头像叠三枚角标遮挡面部。729 条所有持有者条件一致的技能在技能名旁写一次；其余 34 条条件不同的技能（如线索搜集·β）将持有者按解锁条件分段展示。超过 10 位持有者默认收起，点击「+N」展开。
  - 容器窄于 860px 时，持有干员移至描述下方通栏排布，头像缩至 56px、方砖缩至 36px。
  - 描述富文本直接由游戏数据转换，采用设计系统[富文本](/arknights/rich-text)样式（`.ak-rt-vup` / `vdown` / `kw` / `rem`）与宽版术语提示（`.ak-rt-term.ak-tip--wide`），颜色全部使用 CSS 变量不再硬编码。
- **干员视图（新增）**：每张卡片展示一位干员（头像 + 名称）及其「技能 1」「技能 2」两槽（单槽的 104 位干员不渲染空槽），每槽按精英阶段依次列出完整技能升级链。干员视图支持「游戏顺序（稀有度降序 → `charId`）」与「名称」排序，被筛掉的技能在卡内淡化显示。

## 分享链接

新增地址栏 `#` 状态支持，格式与干员一览、道具一览一致：

- **筛选参数**：`room=1-CONTROL;MANUFACTURE`、`target=1-gold;exp`、`phase=1-e0;e2`（`e0l30` 表示精英零 30 级）、`rarity=1-6;5`、`prof=1-WARRIOR`。
- **其他参数**：`_s` 搜索词、`_o` 排序（`order-d` / `eff-d` / `holders-d` / `name-a`，游戏正序省略）、`_d=1` 干员视图。

## 现网对照

新版与现网数据的 763 条技能、432 位干员及 929 条「干员 × 技能」持有记录完全一致；同名不同条目（如精零与精二两版或跨设施同名技能）照旧分列并明确标出替换关系。

| 现网实现 | 新版设计系统结构 | 说明 |
|---|---|---|
| <code v-pre>{{参阅}}</code>（Cbox2） | [`.ak-cbox--tip`](/components/cbox) | 页面正文，不归小工具管 |
| 10 个 `== 设施 ==` 章节 + 目录 | 「设施」筛选行 + 吸顶结果分组 `.rs-section` | 撤掉右侧目录 |
| `wikitable.logo mw-collapsible mw-collapsed` | `.rs-section` + `.rs-row-item` | 全部展开，不再逐个手动展开表格 |
| 灰底图标格（`#999999`） | `.rs-tile`（游戏技能名条底色 + 白色图标） | 不再依赖 <code v-pre>{{#widget:style}}</code> 适配暗色 |
| 描述中的 <code v-pre>{{color}}</code> / <code v-pre>{{术语}}</code> | [`.ak-rt-*`](/arknights/rich-text) + `.ak-rt-term[data-ak-tip]` | 颜色全部改用设计变量 |
| 头像叠稀有度 / 职业 / 精英三枚内联小图 | [`.ak-op-card--sm`](/arknights/op-card)（`__prof` / `__rarity`）+ 行内 `.ak-elite` + 提示 | 新增职业与稀有度筛选 |
| （无） | `.rs-filter` 五行 [`.ak-chip`](/components/chip) | |
| （无） | [`.ak-search`](/components/search) · `.ak-select` + 方向钮 · [`.ak-btn-group`](/components/button/) | 搜索 / 排序 / 视图切换 |
| （无） | 已选条件 [`.ak-tag`](/components/tag) + 复制链接（[Toast](/components/toast)）+ [`.ak-pagination`](/components/pagination) | |
| （无） | `.rs-op` 干员卡 | 干员视图 |
| （无） | [`.ak-empty`](/components/empty) | 无结果空状态 |

## 实现细节与已知边界

- **未直接照搬的游戏视觉**：没有把游戏技能名条的设施底色铺满整行（铺满会干扰描述与头像阅读），而是收束为行首方砖；也没有照搬进驻面板 40px 圆形光环图标，改将光环的亮色用于暗色主题下的设施线稿与分组色条。
- **组件抽离规划**：筛选行、工具条、结果栏与分页条（`.rs-*`）计划与干员一览 `.ol-*`、道具一览 `.il-*`、敌人一览 `.el-*` 统一抽离为通用筛选列表组件；方砖 `.rs-tile` 可在干员页「后勤技能」表格改造时一并收入 `arknights/` 组件库。
- **无 JS 降级**：预览页在 `<noscript>` 中给出提示。若生产环境需保留现网的无 JS 静态可读性，可在模板层先输出静态表格再由小工具接管。

::: details 数据源与游戏逻辑对应
### 读取的五张游戏数据表

现网采用「游戏数据 → 编辑誊录进 Cargo → 页面查表」的链路，新版直接从 torappu 解包的 gamedata 构建：

| 数据表 | 读取字段 | 页面用途 |
|---|---|---|
| `building_data.buffs` | `buffName` / `description` / `roomType` / `sortId` / `buffCategory` / `efficiency` / `targets` / `skillIcon` / `buffColor` · `textColor` | 技能行内容、设施分组、排序、作用对象筛选、方砖底色 |
| `building_data.chars` | `buffChar[i].buffData` 与解锁条件 `cond`（精英阶段 + 等级） | 持有干员、解锁阶段筛选、升级替换链、干员视图 |
| `building_data.rooms` · `buffSortData` | 设施名、各设施效率排序分组（`hasEfficiencySort` / `efficiencyTargetDict`） | 设施芯片、作用对象芯片 |
| `character_table` | 干员名 / 稀有度 / 职业 / 分支 | 持有干员筛选、头像稀有度底色 |
| `gamedata_const.termDescriptionDict` · `richTextStyles` | `<$cc.xxx>` 术语释义、`<@cc.vup>` 等富文本标签 | 构建快照时预处理为富文本 HTML |

### 游戏 UI 与排序规则对应

- **技能名条与升级链**：参考干员详情页 `BuildingBuffDescView`（`_bkgTitle`、`buffColor` / `textColor`、`BuildingBuffUtil.FindUnlockedBuffFromSlot`、`BuildingBuffDescStruct.nextLevelBuff`）。
- **设施线稿与暗色高亮色**：10 张设施白色线稿取自 `arts/building/buffs/buff_icon_hub`，暗色主题下的设施高亮色取自 `arts/building/buffs/buff_image_config`（进驻面板光环色）。
- **排序与作用对象匹配**：对应基建进驻面板的 `CharSortType.BUFF_SORTID`（设施分段升序）、`CharSortType.EFFICIENCY` 以及 `StationCharViewModel.BuffStruct._CheckBuffMatchesTarget`。
- **未采用技能类别筛选**：进驻面板中的 `buffCategory`（产出 / 功能 / 恢复）在 763 条技能里几乎完全跟随设施划分（仅 2 条例外），单独展示反而容易让读者困惑。
:::
