<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 搜索面板

参考 Citizen 的 Command Palette 设计，搜索功能采用**居中悬浮的「终端窗口」**，带有直角边框、顶部 3px 青色色条、56px 输入行以及 `--ak-bg-overlay` 遮罩和 2px 背景模糊。相比直接挂在页眉下方的下拉建议框，居中面板不会与半透明黑玻璃页眉叠出杂乱层次，能更好地收拢注意力，同时天然适配手机端全宽卡片。

核心脚本 `packages/css/src/search-palette.js` 基于原生 DOM 编写，不依赖 Vue 或 Codex，皮肤与预览站共用；面板样式位于 `chrome/search-palette.css`，页眉触发器位于 `chrome/header.css`。

<SkinFrame :height="640" state="palette" caption="空查询状态：展示最近访问记录与快捷入口（读取侧栏首个门户前几项）" />

<SkinFrame :height="640" state="palette" query="yh" caption="输入 yh：本地索引按拼音首字母精确命中「银灰」并自动高亮，末尾固定提供全文搜索" />

## 渐进增强机制

Mustache 模板默认输出原生搜索表单 `form.ak-header__search#searchform > #searchInput`，在无 JS 环境下可直接提交到 `Special:Search`。脚本就绪后自动完成三步升级：

1. **替换页眉触发器**：将页眉中的原生表单替换为形似输入框的按钮 `button.ak-search-trigger`（带 `aria-haspopup="dialog"` 与 `aria-keyshortcuts`），点击或聚焦按回车即可打开搜索面板；
2. **搬运原有表单**：将**同一个 `<form>` 节点**完整迁入面板顶部，保留 `#searchform`、`action`、隐藏 `title` 字段与 `#searchInput`，依赖这些 ID 的现网小工具完全不受影响；在无高亮建议项时按回车依然触发 MediaWiki 原生 Go 跳转（精确标题直达，否则进入全文搜索页）；
3. **接管快捷键**：绑定 `/`、`Ctrl` / `⌘ K` 与 MediaWiki `accesskey F`。

## 键盘操作与搜索交互

| 按键或前缀 | 行为说明 |
|---|---|
| `/` · `Ctrl` / `⌘ K` | 打开搜索面板（也可点击手机页眉图标 `.ak-header__search-toggle` 或使用 `accesskey F`） |
| `↑` / `↓` | 在结果项间循环移动高亮（末项按 `↓` 回到首项，首项按 `↑` 跳到末项，不会退回「无高亮」状态）。高亮行采用 2px 青色左条与淡青底色 |
| `↵` | 有高亮项时打开该条目；无高亮项时执行原生 Go（精确标题直达，否则全文搜索） |
| `⌘` / `Ctrl` + `↵` | 在新标签页中打开高亮项 |
| `⇧` `↵` | 直接执行全文搜索 |
| `Esc` | 输入框有内容时先清空文字，再次按下关闭面板 |
| `/` 开头 · `>` `#` `@` `~` | 呼出命令列表，或进入对应模式（`>` 动作、`#` 分类、`@` 用户、`~` 文件），模式标签以主色实底矩形展示；在空输入下按退格、`←` 或返回按钮退出模式 |

### 核心交互细节

- **防误跳的预高亮规则**：普通标题搜索**不默认高亮第一条**，防止用户输入「陈」按回车却意外跳去首条建议「陈晖洁」，也避免在新结果到达前误点旧列表（继续输入会立刻清空高亮）。
  - 仅在**精确命中**时预先高亮：某行标题或命中的重定向 `matched` 与输入完全一致，或数据源标注了 `exact: true`（例如本地索引的别名或拼音首字母整词命中 `yh` → 银灰）。此时回车去向与原生 Go 一致，页脚的 `↵` 提示会在「前往」与「打开」之间自动切换。
  - 命令列表与筛选模式属于选择器，仍默认高亮第一条。
- **命中片段加粗**：由于匹配可能出现在标题任意位置而非仅前缀，结果标题对**命中的文本片段加粗**、其余保持常规字重（例如搜「灰」展示为「银**灰**」）。没有文本片段匹配的条目（最近访问、命令、纯拼音或别名命中）整行维持标题常规字重。
- **空查询与单主动作**：空查询时展示最近访问（`localStorage['akds-recent']`，最多存 8 条，包含标题、链接、描述与缩略图）、操作提示与快捷入口（读取侧栏首个门户 `#p-navigation`）。结果行只将「打开」作为唯一主动作，不额外为每行附加「编辑」按钮；仅最近访问条目提供「移除 ×」按钮（桌面端始终占位并在高亮时显形，避免右侧元数据跳动）。
- **空模式提示**：进入某个模式但尚未输入关键字、且数据源无可列项时（例如 `~` 文件模式，或在无分类页面进入 `#` 分类模式），列表区显示该模式的说明文案 `desc`，而不误报「没有标题匹配」。

## 触屏适配与无障碍

- **触屏防误触**：鼠标与触控笔悬停会高亮所在行，但手指点按不会触发悬停高亮——移动端点击时浏览器常先补发一次 `mousemove`，若因此临时弹出「移除 ×」，紧随其后的点击会误删记录。因此触屏设备（`hover: none` 且 `pointer: coarse`）改为直接常显 `36px` 见方的「移除 ×」，所见即所点。
- **手机端精简排布**：触屏隐藏键盘快捷键提示，并在右上角提供「取消」按钮（桌面端由页脚动态 `Esc` 提示替代）。`≤ 639px` 时面板距屏幕两侧留 `8px` 边距，结果行省去类型标签与英文副标。
- **无障碍（ARIA）**：面板标记 `role="dialog"` 与 `aria-modal="true"`，输入框标记 `role="combobox"`。焦点始终停留在输入框中，通过 `aria-activedescendant` 向读屏器播报当前高亮项，结果总数由 `aria-live` 区域朗读。点击结果行或面板空白区域不会夺走焦点；若焦点意外落到面板外，按键仍归面板处理并将焦点拉回输入框。`Tab` 在面板内循环，关闭后焦点交还触发按钮。
- **状态类**：`.has-query`（输入框有字）、`.has-mode`（处于模式中）、`.is-loading`（请求中）、`.is-closing`（关闭过渡）。

<SkinFrame :width="390" :height="720" state="palette" query="陈" caption="390px 手机视图：页眉搜索收成图标，点击展开全宽搜索卡片并在右上角提供「取消」" />

## MediaWiki 接入与数据源

MediaWiki 环境下的数据源由 `skin/resources/search-providers.js` 提供（预览站使用 `preview/search-mock.js`），与核心脚本同属 `skins.akds.js` 模块。`search(q, signal)` 返回分组数组 `{ id, label, en, items }[]`：

| 数据层 | 来源接口 | 说明 |
|---|---|---|
| **标题搜索** | `GET /rest.php/v1/search/title?q=&limit=10` | 与 Vector 2022 / Citizen 相同；缩略图依赖 PageImages，简介依赖 ShortDescription 或 Description2（PRTS 可用 <code v-pre>{{SHORTDESC:…}}</code> 补充）；`matched_title` 仅在别名式重定向时展示，并作为 `matched` 参与精确命中判定 |
| **本地即时索引（可选）** | `mw.hook('akds.search.local').fire(fn)` 注入 `fn(q) → Group[]`（线上 Skin:Arknights 钩子名为 `mw.hook('skin.arknights.search')`） | 可接入干员、道具、关卡 JSON（由 Cargo 定时导出到 `MediaWiki:*.json` 或缓存到 IndexedDB），实现零网络等待的拼音首字母与别名检索，并附带职业图标与稀有度元数据（如上方预览的 `yh` → 银灰、`nts` → 能天使） |
| **`>` 动作** | 读取本页菜单 `#p-views`、`#p-cactions`、`#p-tb`、`#p-personal` 与常用特殊页面 | 将当前页面的操作入口转化为可搜索命令 |
| **`#` 分类** | 空查询查本页所属分类（`prop=categories`）；有输入查前缀（`list=prefixsearch&psnamespace=14`） | 快速浏览当前页分类或跳转全站分类 |
| **`@` 用户 · `~` 文件** | `list=allusers&auprefix=` · `generator=prefixsearch&gpsnamespace=6&prop=pageimages` | 文件模式空查询时不发请求（`gpssearch` 为必填参数，空串会返回 `missingparam` 错误） |
| **兜底提交** | `Special:Search?search=q&go=Go` 与 `…&fulltext=1` | 无高亮项按回车触发 Go；`⇧ ↵` 或点击列表末行进入全文搜索 |

::: warning 必须关闭核心自带的 mediawiki.searchSuggest
MediaWiki 核心的 `mediawiki.page.ready` 会在搜索框**聚焦时**懒加载 `mediawiki.searchSuggest`，在 `#searchInput` 下方绘制旧式下拉框。由于搜索面板复用了原 `#searchInput`，若不关闭就会在面板内部叠出第二份建议列表。

正确做法与 Vector 2022 一致：在启用搜索面板时，通过 `SkinPageReadyConfig` 钩子将 `search` 开关置为 `false`（如 Skin:Arknights 的 `SkinHooks::onSkinPageReadyConfig()`）。**切勿**尝试通过 `Skin::getDefaultModules()` 移除——MediaWiki 1.43 中该钩子的 `search` 分组本来就是空的，覆写它不会生效。
:::

::: details 配置开关、线上皮肤定制与按需加载
- **开关与多语言消息**：设置 `$wgAKDSSearchPalette = false` 可关闭搜索面板、保留原生表单（需通过 `ResourceLoaderGetConfigVars` 钩子导出为 `wgAKDSSearchPalette`）。界面文案统一使用 `akds-search-*` 系统消息（已内置 `zh-hans` 与 `en`）。
- **线上皮肤 Skin:Arknights 对应配置**：
  - 开关与消息：`$wgArknightsSearchPalette` 与 `arknights-search-*`；
  - 本地索引与存储：钩子为 `mw.hook('skin.arknights.search')`，最近访问存于 `localStorage['arknights-search-recent']`，`$wgArknightsSearchIndex` 可将 Cargo 表自动导出为带服务端拼音的本地索引；
  - 快捷入口与按需加载：空态快捷入口读取 `MediaWiki:Arknights-search-shortcuts`；整套面板拆分为独立模块 `skins.arknights.search`，悬停触发器时预取，聚焦或按快捷键时加载并打开。
- **体积与后续规划**：`search-palette.js` 未压缩约 `35KB`（gzip 约 `11KB`），推荐在接入时拆为独立 ResourceLoader 模块，利用 `mw.loader.using` 在悬停或聚焦触发器时预加载。后续计划扩展 `/ns:` 命名空间模式、RelatedArticles 关联推荐与 Cargo 查询模式。
:::

## DOM 结构与 CSS 参考

面板 DOM 由脚本动态生成，以下类名为样式契约：

```text
.ak-palette-backdrop
.ak-palette[role=dialog]
  __head    [__back] __icon [__chip] form.__form > input#searchInput  [__clear] __close  __loading
  __body > __viewport > __list[role=listbox] > __group[role=group] > __label + __item[role=option] > __link( __thumb __text( __title __desc ) __meta ) + __actions
                      | __empty( __empty-title __empty-desc __shortcuts )
  __foot    __foot-left  __hints > span > kbd.ak-kbd
```

<CssClasses :files="['chrome/search-palette.css']" />

<CssSelectors :files="['chrome/search-palette.css']" />
