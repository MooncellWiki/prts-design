# 资源模块与加载顺序

为了让 PRTS Design 既能完整驱动 Arknights 皮肤，又能让其他皮肤上的小工具按需复用组件样式，皮肤的 ResourceLoader 样式模块按「仅皮肤专用」与「组件可独立复用」拆分为五个模块。

## ResourceLoader 模块划分

以下以参考骨架 `skin/skin.json`（前缀 `skins.akds.*`）为例；线上生产皮肤 Skin:Arknights 采用完全相同的拆分方式，只是将前缀换为 `skins.arknights.*`，并额外补充了 `skins.arknights.icons`（OOUI 图标）与最后加载的胶水样式 `skins.arknights.styles`。

| 模块名 | 包含内容 | 加载场景 |
|---|---|---|
| `skins.akds.base` | Codex 颜色桥接 + 皮肤素材变量 + `base/`（全局基底、正文排版、表格、表单、特殊页面等），并启用 `SkinModule` 的基础特性 | 仅 Arknights 皮肤加载 |
| `skins.akds.components` | `tokens.css` + `scope.css` + 通用组件 + 装饰元素 + 方舟组件 + 工具类 + 强制色适配（共 80 个 CSS 文件） | Arknights 皮肤默认加载；**其他皮肤加载组件的唯一入口**（`mw.loader.using("skins.arknights.components")`） |
| `skins.akds.fonts` | 自托管字体声明（`fonts.css`，包含 Novecento Sans Wide、Bender、Noto Sans SC 切片、Oswald、Chakra Petch；等宽字体直接走系统） | Arknights 皮肤默认加载；独立拆分便于低带宽或用户偏好整体关闭 |
| `skins.akds.shell` | `chrome/`（页眉、头图、侧栏、页面头、目录、页脚、搜索面板与响应式断点，共 15 个文件） | 仅 Arknights 皮肤加载 |
| `skins.akds.tokens` | 仅包含 `tokens.css` + `scope.css` | **不加入皮肤默认 `styles`**；仅供其他皮肤上的小工具在只需 CSS 变量时按需加载 |
| `skins.akds.js` | `skin.js`、`client-prefs.js`、`sections.js`、`sidebar-tree.js`、`search-palette.js`、`search-providers.js` | 所有页面加载 |

::: details 为什么必须这样拆分模块？（MediaWiki 1.43 机制限制）
这种命名和拆分由 MediaWiki ResourceLoader 的三条底层行为决定：

1. **皮肤 `styles` 按模块名字母序输出**：`ClientHtml::makeLoad()` 会对样式模块执行 `sort()`，而不是按 `skin.json` 的书写顺序加载。因此实际层叠顺序固定为 `base` → `components` → `fonts` → `shell`。这也是皮肤骨架模块命名为 `shell` 而不是 `chrome` 的原因——如果叫 `chrome`，字母序会排在 `components` 之前，导致页眉无法覆写组件默认样式。
2. **纯样式模块不能声明 `dependencies`**：带有 `dependencies` 的模块会被 ResourceLoader 判定为通用模块（`LOAD_GENERAL`），放入皮肤 `styles` 时会被直接跳过。因此 `skins.akds.components` 自己内置了 `tokens.css` 与 `scope.css`，确保其他皮肤只需加载这一个模块就能正常工作。
3. **动态加载样式的插入位置**：`mw.loader.using()` 动态插入的 `<style>` 位于皮肤样式之后、`MediaWiki:Common.css`（`site.styles`）之前。这意味着在 Vector 2022 中，组件样式能正常压过 Vector 默认样式，同时仍允许站点管理员在 `Common.css` 中做局部微调。
:::

## CSS 层叠顺序

ResourceLoader 拼接模块时**不会解析 CSS 中的 `@import`**，因此 `skin.json` 必须逐个列出文件。为了避免顺序漂移，所有加载顺序以 `packages/css/src/index.css` 为唯一准绳：

```text
fonts → tokens → bridge-codex → base/skin-assets → base（root 最前）
  → scope → components → decor → arknights → utilities → forced-colors → chrome
```

其中前四个文件只声明 `@font-face` 或 CSS 变量，不产生样式覆盖冲突；从 `tokens` + `scope` 到 `forced-colors` 这一段，就是独立发布包 `standalone.css` 与 `skins.*.components` 的完整内容。

增删样式文件或调整 `index.css` 顺序后，运行以下命令自动同步到 `skin/skin.json`：

```sh
node scripts/css-order.ts --write   # 同步到 skin.json；不加 --write 则仅做校验（CI 使用）
```

### 几条关键的顺序约定

- **`base/` 排在组件之前**：让所有 `.ak-*` 组件样式都能自然覆盖正文默认规则；同时正文规则本身排除了 `.ak-not-prose` 子树。
- **`scope.css` 紧跟 `base/` 之后、组件之前**：为正文及外部宿主提供排版基准与宿主样式重置，同时不阻挡后续组件规则生效。
- **`chrome/` 排在最后**：页眉、搜索面板等骨架区域里复用了 `.ak-btn`、`.ak-menu` 等组件，排在最后即可直接按骨架需要覆写样式。
- **层内收尾文件顺序敏感**：`components/title-reset.css` 必须在所有通用组件之后；`arknights/table-numerals.css` 必须在所有方舟组件之后；`chrome/responsive.css` 汇总全部断点规则，必须位于骨架层最后。
- **不进入默认构建的文件**：示例活动主题 `chrome/demo-theme.css` 与干员舞台换皮草案 `charinfo.css` 不在 `index.css` 和 `skin.json` 中。

## 体积参考

以下为当前源码实测体积（`gzip -9`）：

| 模块 / 部分 | 源码未压缩 | gzip 后 |
|---|---|---|
| `skins.akds.base`（15 个文件） | 59 KB | 17 KB |
| `skins.akds.components`（80 个文件，同 `standalone.css`） | 191 KB | 49 KB |
| `skins.akds.shell`（15 个文件） | 71 KB | 20 KB |
| **皮肤 CSS 源码合计** | **约 321 KB** | **约 84 KB** |
| **经 ResourceLoader 压缩去除注释后（线上实际传输）** | **约 198 KB** | **约 35 KB** |
| 其他皮肤单独加载 `skins.akds.components`（压缩后） | 约 118 KB | 约 21 KB |
| 自托管字体样式 `fonts.css`（另计） | 110 KB | 32 KB |

**关于字体与脚本开销**：
- 字体文件采用按需下载：Noto Sans SC 按 Google Fonts 标准切分为 101 个 `unicode-range` 分片（总计约 4.5 MB），单个常规中文页面实际只下载其中 5–15 片；拉丁字体按实际用到的字重一次性加载。
- 皮肤脚本压缩前体积约 `skin.js` 21 KB（gzip 8 KB）、`sidebar-tree.js` 14 KB（5 KB）、`search-palette.js` 35 KB（11 KB）、`search-providers.js` 9 KB（4 KB）。悬浮搜索面板核心可按需拆分为独立模块，在用户悬停或聚焦搜索框时预加载。
