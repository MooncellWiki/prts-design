# 分阶段迁移与上线

为了把现有 prts.wiki 站点平稳过渡到 Arknights 皮肤，建议按「组件先行 → 皮肤灰度 → 模板改造 → 设为默认」的节奏分四个阶段推进。

## 分阶段推进计划

### Phase 0：安装皮肤，先在旧皮肤里用上组件

1. 在站点安装生产皮肤 [Skin:Arknights](https://github.com/MooncellWiki/mediawiki-skins-Arknights)（`wfLoadSkin( 'Arknights' )`）。如果暂不向普通用户开放选择，可先将 `arknights` 加入 `$wgSkipSkins`。
2. 皮肤装好后，其注册的 `skins.arknights.components` 模块在任意皮肤下都可用。小工具（如 `prts-widgets`）和新建模板可以先在 Vector 2022 下通过 `mw.loader.using("skins.arknights.components")` 引入组件样式，并在最外层包裹 `ak-scope`。
3. 逐步把现有模板里写死的颜色替换为 CSS 变量（如 `data-rarity`、`.ak-rt-*`、`.ak-item` 等）。

### Phase 1：开放皮肤作为可选项（灰度验证）

- 从 `$wgSkipSkins` 中移出 `arknights`，保持 `$wgDefaultSkin` 不变。
- 允许编辑和核心用户在「参数设置（`Special:Preferences`）」中自主切换试用。
- 重点收集依赖旧版 Vector 选择器（`.vector-*`、`#mw-panel`）的小工具（Gadgets）兼容问题并逐一修复。

### Phase 2：核心模板与页面改造

- 对照[现网模板对照表](/guide/templates#现网模板与组件对照表)和[干员页样例](/patterns/operator)，分批改造干员、关卡、道具、首页等高频模板与 Lua 模块，使其输出设计系统组件结构。
- 将 Cargo 查询结果表的自定义模板切换为 `.ak-*` 组件。

### Phase 3：设为站点默认皮肤

- 将 `$wgDefaultSkin` 设为 `'arknights'`。
- 评估并用响应式 Arknights 皮肤统一移动端体验，逐步替代原有的 MobileFrontend + Minerva（prts.wiki 已采用此方案并停用 `m.` 域名）。

### 上线后的持续回归

- 样式重构前后，运行 `pnpm e2e --project=snapshots` 对比预览页在深浅主题、窄屏与活动主题下的计算样式快照。
- 每次提交 PR 时，CI 自动运行跨宿主一致性测试（`pnpm e2e --project=hosts`）与 Storybook 巡检，确保组件在 Arknights、Vector 2022 和站外三处外观完全一致。

## 上线前检查清单

| 检查项 | 关注要点 | 当前状态 |
|---|---|---|
| **明暗主题切换** | 深色 / 浅色 / 跟随系统切换无首屏闪烁，未登录访客也能持久记住 | 待查 |
| **核心页面回归** | 干员页、关卡页、首页以及搜索、历史、差异、参数设置等特殊页面视觉检查 | 待查 |
| **键盘完整可达** | 页眉、侧栏（桌面飞出与抽屉树）、页面动作簇、Tabber、对话框、下拉菜单均可纯键盘操作 | 待查 |
| **侧栏 `#MenuSidebar`** | 桌面端悬停/点击飞出不被裁切、不被页眉遮挡，当前页路径高亮；抽屉中自动展开并记住折叠状态 | 待查 |
| **无障碍对比度** | 浅色模式下的富文本、链接与次要文字均达到 WCAG AA（≥ 4.5:1） | 待查 |
| **移动端防横向溢出** | ≤ 390px 窄屏无整页横向滚动条（表格能局部横滚，满宽组件自带 `border-box`） | 样例页已通过 360/414 脚本校验；上线前需真机复核 |
| **小工具（Gadgets）迁移** | 盘点并改造所有强依赖 Vector 选择器的小工具 | 待查 |
| **打印样式** | 检查打印预览是否正常白底黑字并隐藏导航、页眉与编辑链接 | 待查 |
| **旧 Widget 图片高度** | 核查 `img { height: auto }` 对依赖 HTML `height=` 属性的旧小工具图标是否有影响（见[图片与图库](/content/media)） | 待定 |
| **TabberNeue 变体类名** | 确认 `<tabber class="…">` 上的变体类能正确渲染到 `.tabber` 根元素 | 待查 |

::: warning 为什么移动端不能出现任何横向溢出？
在移动端 Chrome 中，页面里哪怕只有一个元素超出了屏幕宽度，浏览器也会自动撑宽布局视口并缩小整页显示比例，同时把右下角「回到顶部」之类的 `fixed` 按钮推到可视区之外。

因此，所有 `width: 100%` 或带 `min-width` 的新组件都必须自带 `box-sizing: border-box`（MediaWiki 默认不做全局盒模型重置）。
:::
