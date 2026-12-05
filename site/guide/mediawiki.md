# 皮肤接入总览

本节面向 **MediaWiki 皮肤开发者与站点管理员**，说明如何把 PRTS Design 集成到 MediaWiki 1.43 皮肤中。如果你只是编写 Wiki 模板或站内 Vue 小工具，直接看[在 Wiki 模板中使用](/guide/templates)或[在 Vue / 小工具中使用](/guide/vue)即可。

MediaWiki 皮肤通过 ResourceLoader 统一加载全部样式；安装好皮肤后，不仅 Arknights 皮肤下生效，站内其他皮肤（如 Vector 2022）也可以按需调用组件样式模块 `skins.arknights.components`。

::: tip 本仓库 skin/ 与生产皮肤 Skin:Arknights 的关系
prts.wiki 线上实际部署的是独立仓库 [mediawiki-skins-Arknights](https://github.com/MooncellWiki/mediawiki-skins-Arknights)（皮肤名 `arknights`）。它通过 `scripts/sync-design-system.sh` 将本仓库的 `packages/css/src/` 原样同步过去，所有设计系统 CSS 改动只在本仓库维护。

本仓库内的 `skin/` 目录是一套不写 PHP 的轻量参考骨架，用于本地验证与文档演示。两者主要命名差异如下：

| 对比项 | 本仓库参考骨架（`skin/`） | 线上生产皮肤（Skin:Arknights） |
|---|---|---|
| 皮肤标识 | 皮肤名 `akds`，在 `bodyClasses` 中手动补充 `skin-arknights` | 皮肤名 `arknights`，MediaWiki 自动输出 `body.skin-arknights`（CSS 统一认这个类） |
| 样式模块前缀 | `skins.akds.*`（`base` / `components` / `fonts` / `shell` / `tokens`） | `skins.arknights.*`，额外包含 `icons`（OOUI 图标）与排在最后的胶水样式 `styles` |
| 站点配置项 | `$wgAKDSDefaultTheme`、`$wgAKDSSearchPalette` | `$wgArknightsThemeDefault`、`$wgArknightsSearchPalette`（完整清单见皮肤仓库 README） |
| 搜索钩子与缓存 | `mw.hook('akds.search.local')`、`localStorage['akds-recent']` | `mw.hook('skin.arknights.search')`、`localStorage['arknights-search-recent']`，另支持 Cargo 本地拼音索引 |
| 偏好存储机制 | 使用核心 `clientPrefEnabled` | 沿用同一套 `*-clientpref-*` 类名，但所有访客均存本机 `localStorage`（详见[阅读设置](/chrome/prefs#线上皮肤-skin-arknights-的实现)） |
| 侧栏 `#MenuSidebar` | 兼容现网内联脚本搬运 | 服务端直接解析 `MediaWiki:MenuSidebar`，无需内联脚本 |
| SVG 图标 Sprite | 内联在 `skin.mustache` | 由同步脚本抽取为 `templates/IconSprite.mustache` 内联输出 |
:::

## 目标环境与本节导航

- **目标版本**：MediaWiki 1.43.9（prts.wiki 现网默认皮肤为 Vector 2022，移动端原为 MobileFrontend + Minerva）。
- **已兼容的常用扩展**：TemplateStyles、Gadgets、Widgets、TabberNeue、Cargo、SemanticMediaWiki、DPL3、Echo、CodeMirror、WikiEditor、UniversalLanguageSelector、MsUpload、PageImages、TextExtracts。
- **未安装 / 不需要**：DarkMode（皮肤已内置明暗双主题）、Popups、VisualEditor。

本节文档拆分如下：

| 页面 | 内容 |
|---|---|
| **本页** | 皮肤目录结构、`skin.json` 核心配置、主题机制与扩展适配 |
| [资源模块与加载顺序](/guide/resourceloader) | ResourceLoader 模块划分、CSS 层叠顺序与体积统计 |
| [页面骨架结构](/guide/skin-template) | `skin.mustache` 的 DOM 约定、门户映射、页脚数据与 `#MenuSidebar` |
| [分阶段迁移与上线](/guide/rollout) | 从 Vector 平滑迁移的阶段步骤与上线前检查清单 |

## 安装与目录结构（参考骨架）

将仓库的 `skin/` 目录复制到 MediaWiki 的 `skins/AKDS/`（部署时需跟随符号链接复制实体文件），并在 `LocalSettings.php` 中执行 `wfLoadSkin( 'AKDS' )`：

```text
skins/AKDS/
├── skin.json                    注册皮肤、ResourceLoader 模块与客户端偏好
├── templates/skin.mustache      纯 Mustache 页面骨架（无需 PHP 类）
├── i18n/{en,zh-hans}.json       界面多语言文案
└── resources/
    ├── skin.js                  主题切换、抽屉、目录滚动高亮、标签页等交互脚本
    ├── search-providers.js      悬浮搜索面板的 MediaWiki 数据源
    └── ...                      其余 CSS、字体、图标与通用脚本均链接自 packages/css/src/
```

### `skin.json` 核心配置要点

```json
"ValidSkinNames": {
  "akds": {
    "class": "SkinMustache",
    "args": [{
      "name": "akds",
      "template": "skin",
      "responsive": true,
      "supportsMwHeading": true,
      "toc": false,
      "wrapSiteNotice": true,
      "clientPrefEnabled": true,
      "bodyClasses": ["skin-arknights"],
      "styles": ["skins.akds.base", "skins.akds.components", "skins.akds.fonts", "skins.akds.shell"],
      "scripts": ["skins.akds.js"]
    }]
  }
}
```

需要注意四项关键设置：

- **`styles` 的模块顺序**：MediaWiki 会按模块名的**字母顺序**拼接样式输出，因此这四个模块名专门设计为 `base` < `components` < `fonts` < `shell`，且均不声明 `dependencies`（原因详见[资源模块与加载顺序](/guide/resourceloader)）。
- **`toc: false`**：关闭 MediaWiki 默认插在正文里的内联目录，改由皮肤通过 `data-toc` 在右侧或浮层渲染目录。
- **`supportsMwHeading: true`**：配合站点的 `$wgParserEnableLegacyHeadingDOM = false` 启用新版标题 HTML，标题旁的编辑链接才能正常实现「悬停显示」和右对齐。
- **关闭原生搜索建议**：为避免与悬浮搜索面板冲突，需在 `SkinPageReadyConfig` 钩子中将 `search` 设为 `false`（详见[搜索面板](/chrome/search)）。

## 明暗主题与 Codex 适配

- **主题切换机制**：在 `<html>` 上通过 `skin-theme-clientpref-os`（跟随系统）、`skin-theme-clientpref-day`（档案/浅色）和 `skin-theme-clientpref-night`（终端/深色）三个类切换，与 Vector 2022 一致。内联脚本在首帧渲染前同步该类名，避免页面闪屏。
- **核心界面自动换肤**：`bridge-codex.css`（包含在 `skins.akds.base` 中，仅 Arknights 皮肤加载）把 MediaWiki Codex 的 `--background-color-base`、`--color-progressive` 等变量映射到了 `--ak-*` 语义变量。因此 `mw-message-box`、Codex 表单、Echo 弹窗等核心 UI 会自动跟随明暗主题；OOUI 少量写死的颜色则在 `base/forms.css` 中单独覆写。
- **白色线稿图标反色**：模板中引入游戏白色线稿图标时加上 `.ak-glyph`，浅色主题下会自动应用反色滤镜。

## 与常见扩展的配合

| 扩展 / 功能 | 适配方式与注意事项 |
|---|---|
| **TabberNeue** | `base/tabber.css` 已统一美化。如需使用盒状或块状变体（`ak-tabber-boxed` / `ak-tabber-block`），类名必须直接写在 `<tabber class="…">` 上，套外层 `<div>` 不生效。详见 [TabberNeue](/content/tabber)。 |
| **Cargo / SMW / DPL3** | 查询结果表（`.cargoTable` / `table.mw-datatable`）自动继承 `wikitable` 样式；采用模板输出格式时，可直接输出 `.ak-*` 组件。 |
| **Echo 通知** | 徽标使用黄色 `.ak-badge`（高危警报用 `--danger` 红色）。通知弹窗属于页眉下拉浮层，在深浅主题下均保持深色页眉配色，具体覆写方式见[页眉 · 下拉浮层规范](/chrome/header#下拉浮层规范)。在窄屏（`<1120px`）下点击铃铛直接跳转 `Special:Notifications`。 |
| **WikiEditor / CodeMirror** | 编辑区底色统一适配为 `--ak-bg-inset`，详见[表单控件](/content/forms)。 |
| **MobileFrontend / Minerva** | 推荐直接用 Arknights 皮肤统一承接桌面与移动端（prts.wiki 已停用 `m.` 域名，原 Minerva 的章节折叠由皮肤的 `sections.js` 补齐）。如其他站点仍需保留 Minerva，可仅通过 `mw.loader.using("skins.arknights.components")` 在移动端按需加载组件样式。 |
| **UniversalLanguageSelector** | 语言切换统一收进页眉用户菜单的「界面设置」组（`#p-user-interface-preferences`），不再占据侧栏空间。 |
| **Gadgets（小工具）** | 依赖 `#mw-panel`、`.vector-*` 等旧 Vector 选择器的小工具需要逐步迁移。骨架仍保留了 `#p-personal`、`#p-views`、`#p-cactions`、`#p-navigation`、`#p-tb`、`#searchform`、`#searchInput`、`#firstHeading`、`#bodyContent`、`#catlinks` 等标准 ID。 |
| **Widgets 原生表单控件** | 小工具直接输出的未加类名 `<input>`、`<select>`、`<button>` 会由 `base/forms.css` 自动提供统一外观与表格紧凑样式，旧皮肤的表单样式补丁可直接删除。 |
| **原生搜索建议** | 需在 `SkinPageReadyConfig` 钩子中禁用 `mediawiki.searchSuggest`，防止与悬浮搜索面板冲突。 |
