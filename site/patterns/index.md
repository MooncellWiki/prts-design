# 整页样例

整页样例展示了如何将皮肤骨架与各类组件拼装成真实可用的业务页面。所有样例均运行在本地预览骨架中（位于 `preview/`，由 `python3 scripts/build-preview.py` 从 `preview/_src/` 构建），信息结构取自 prts.wiki 现网页面。

改造的核心原则是**尽量不改动页面 Wikitext**，而是通过升级模板 HTML 结构与小工具前端来接入 PRTS Design。每张整页样例都严格区分两层职责：

- **皮肤层**：负责页面级的整体骨架行为（例如首页隐藏标题与目录、无目录页面展宽正文区域），由 `skin.mustache` 与皮肤样式统一处理，站点无需往 `MediaWiki:Common.css` 写入皮肤补丁（详见[皮肤接入总览](/guide/mediawiki)）。
- **页面层**：负责内容区块的结构与排布，由模板输出配合 TemplateStyles 或由 Vue 小工具实现，最外层容器标注 `ak-not-prose` 以与百科正文排版隔离（详见[在 Wiki 模板中使用](/guide/templates)）。

## 样例清单

| 页面 | 状态 | 说明 |
|---|---|---|
| [首页](/patterns/home) | 设计稿 | 现网首页的轮播横幅、快捷入口、今日信息、亮点干员、近期新增与网站信息 |
| [干员页（陈）](/patterns/operator) | 设计稿 | 完整复现现网「陈」页面的 19 个章节；顶部 `CharinfoV2` 小工具原样复用 |
| [干员一览](/patterns/operators) | 设计稿 | 重构现网 `CharList`：常用三行 + 五类高级筛选页签、数值排序，支持表格 / 卡片 / [干员卡](/arknights/op-card)网格三种视图 |
| [敌人一览](/patterns/enemies) | 设计稿 | 重构现网 `EnemiesListV2`：对齐游戏敌人图鉴五组筛选与八项属性评级，支持表格 / 卡片 / 头像视图 |
| [道具一览](/patterns/items) | 设计稿 | 重构现网 `ItemList`：按游戏仓库四分组整理分类，新增列表视图、分享链接与真正的「其他」兜底筛选 |
| [道具页（干员需求）](/patterns/item-demand) | 设计稿 | 重构现网 `ItemDemand`：按每人用量分档列出全部干员，用途页签兼作合计与筛选，可叠加星级和搜索 |
| [后勤技能一览](/patterns/riic) | 设计稿 | 将现网 <code v-pre>{{后勤技能信息/store}}</code> 的 10 张折叠表改造成交互式筛选列表，直接对接游戏 `building_data`，新增干员视图 |
| [配音一览](/patterns/cv-list) | 设计稿 | 重构现网 `CVList`：一人一行，左边配音、右边干员，干员写明名字，新增 A–Z 跳转、搜索与按干员数排序，沿用现网的 `#语言：配音` 链接 |
| [公招计算](/patterns/recruit) | 设计稿 | 重构现网 `HrCalculator`：按游戏实际规则限制至多 3 标签组合，以 9:00 为基准按保底星级分层，默认展示保底速查 |
| [签名生成](/patterns/ark-sign) | 设计稿 | 重构现网 `ArkSign` 的外围，横幅样式不变：未导入时先给步骤和示例，导入后收起；角色、导出与设置合成一块工作台，已选干员吸顶，可拖动或用键盘排序 |
| [资源库 ak-asset-storage](/patterns/asset-storage) | 设计稿 | 站外工具 `torappu.prts.wiki` 前端设计稿：采用独立骨架 `app-skeleton.html`，含版本 / 变更 / 清单 / 文件 / 剧情资源五页及搜索、状态样例 |
| 关卡页 | 规划 | 组合[关卡](/arknights/stage) `.ak-stage` 头部、地图、[敌人](/arknights/enemy) `.ak-enemy` 列表与掉落 `.ak-item-list` |
| [剧情页（剧情导航）](/patterns/story) | 设计稿 | 将现网 <code v-pre>{{剧情导航}}</code>（510KB / 3,556 链）重构为双栏档案索引，桌面定高分栏、手机端章节条横向滚动，并合并「行动前 / 行动后」条目 |
| 特殊页 / 编辑页 | 规划 | OOUI 与 Codex 样式桥接变量配合 `.ak-body--flat`（见[特殊页面](/content/special-pages)） |
