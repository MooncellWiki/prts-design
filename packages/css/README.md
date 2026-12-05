# @mooncellwiki/prts-design-css

PRTS Design（明日方舟网页设计系统）的纯 CSS 实现，框架无关，也是 prts.wiki 新版皮肤 [Skin:Arknights](https://github.com/MooncellWiki/mediawiki-skins-Arknights) 的样式来源。

本 npm 包仅包含 MIT 协议的样式代码（设计变量、样式作用域、通用组件、方舟组件、工具类、高对比度强制色适配，以及可选的 MediaWiki 正文样式与 Codex 桥接）。自托管字体与游戏素材（版权归鹰角网络所有）不包含在 npm 包中。

## 接入方式

在组件外层添加样式作用域 `class="ak-scope"`（Vue 中使用 `<AkScope>`），即可获得统一的字体、字号、行高与颜色基准；添加 `data-theme="dark"` 或 `data-theme="light"` 可单独指定该区域的明暗主题。

| 运行环境 | 引入方式 | 作用域 |
|---|---|---|
| prts.wiki（Arknights 皮肤） | 皮肤已内置全套样式，直接使用即可 | 自动生效（`body.skin-arknights`） |
| prts.wiki（其他皮肤，如 Vector 2022） | 加载 `mw.loader.using("skins.arknights.components")`（如需官网字体再加载 `"skins.arknights.fonts"`） | 根节点加 `class="ak-scope"` |
| 站外项目（使用打包器） | `import "@mooncellwiki/prts-design-css"` | 根节点加 `class="ak-scope"` |
| 站外纯 HTML 页面 | 通过 `<link>` 引入 `dist/prts-design.min.css` | 根节点加 `class="ak-scope"` |

CDN 引入示例：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/dist/prts-design.min.css">
```

按需引入示例（使用打包器）：

```js
import "@mooncellwiki/prts-design-css";                       // 完整组件包（standalone.css）
import "@mooncellwiki/prts-design-css/tokens.css";            // 仅引入 CSS 变量
import "@mooncellwiki/prts-design-css/components/button.css"; // 单个组件（需先引入 tokens.css 和 scope.css）
import "@mooncellwiki/prts-design-css/base/index.css";        // MediaWiki 正文排版样式（不在默认入口中）
```

> **说明**：
> - 未随包提供的字体会自动回退到 Oswald、Chakra Petch 或系统字体；需要 `.ak-item--bare` 的道具底框时，可自行在 `:root` 中覆写 `--ak-item-bg-1` 至 `--ak-item-bg-6`。
> - `bridge-codex.css` 仅适用于 Arknights 皮肤本身，不要在其他 MediaWiki 皮肤中引入，以免改动原有皮肤的 Codex 配色。

## 样式层叠顺序

皮肤完整样式的加载顺序为：

```text
fonts → tokens → bridge-codex → base/skin-assets → base → scope → components → decor → arknights → utilities → forced-colors → chrome
```

默认发布入口 `standalone.css`（以及 `dist/prts-design(.min).css`）包含其中与皮肤无关的通用部分：`tokens → scope → components → decor → arknights → utilities → forced-colors`。

详细文档：[在纯 HTML 中使用](https://mooncellwiki.github.io/prts-design/guide/html) · [在 Vue 中使用](https://mooncellwiki.github.io/prts-design/guide/vue)
