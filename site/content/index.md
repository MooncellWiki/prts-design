<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# MediaWiki 内容样式

MediaWiki 内容样式负责美化百科正文和系统核心界面，涵盖标题、链接、列表、表格、图片、目录、引用、消息框、折叠块、TabberNeue 标签页与分类栏等元素。这一层规则全部直接作用在 MediaWiki 自动输出的 HTML 上，普通 Wiki 编辑无需记忆任何类名，照常书写 wikitext 即可获得统一的外观。

这一层只针对 MediaWiki 原生 DOM 进行换肤，不提供独立的 Vue 组件。各子页示例下方「HTML」页签里展示的，正是 MediaWiki 实际输出的结构。如果要在模板或 Lua 模块中编写可复用的界面模块，请使用设计系统的[组件](/components/)，写作约定见[在 Wiki 模板中使用](/guide/templates)。

所有内容样式源文件均位于 `packages/css/src/base/`，按功能拆分并在 `base/index.css` 中依次引入。由于内容样式在所有组件样式之前加载，后续加载的组件样式可以直接按加载顺序覆盖默认的正文排版。详见[ResourceLoader 模块 · CSS 层叠顺序](/guide/resourceloader#css-层叠顺序)。

## 样式作用域

不同元素的生效范围有所区分，确保正文排版不干扰界面布局，同时保证特殊页面与编辑器外观一致：

| 容器 | 说明 | 内容样式负责的范围 |
|---|---|---|
| `.mw-body-content` | 皮肤骨架提供的正文容器 | 正文字号、行高、文字颜色，以及标题色条 |
| `.mw-parser-output` | wikitext 解析产物容器 | 段落间距、列表符号、引用块、外链图标、分隔线 `hr`，仅在正文区域生效 |
| 全局范围 | 特殊页面、编辑页、系统弹窗 | 链接颜色、`code` / `kbd` / `mark`、`.wikitable`、原生表单元素以及 Codex / OOUI 颜色桥接，覆盖 `Special:Version` 表格、编辑页按钮等位于 `.mw-parser-output` 之外的元素 |

正文排版规则（标题、段落、列表、引用与链接颜色）都会附带 `:not(:where(.ak-not-prose, .ak-not-prose *))` 排除条件。模板作者只需在组件最外层容器上添加 `.ak-not-prose`，内部元素就会自动退出正文排版，链接颜色也会回退为继承色。详见[设计理念 · 正文与组件隔离](/foundations/principles#正文与组件隔离-prose-not-prose)。

## 文件一览

| 源文件 | 负责内容 | 说明页面 |
|---|---|---|
| `root.css` | 页面底色、选区高亮、键盘焦点环、细滚动条与减弱动效 | [本页 · 全局基底](#全局基底) |
| `typography.css` | 标题与编辑段落链接、段落、链接、行内元素、列表、引用、代码块 | [正文排版](/content/typography) |
| `tables.css` | `.wikitable`、可排序表、Cargo 查询表与 `mw-datatable` | [表格](/content/tables) |
| `media.css` | 缩略图、浮动与对齐、图库、自适应图片 | [图片与图库](/content/media) |
| `toc.css` · `collapsible.css` · `sections.css` · `references.css` | 正文内联目录、`mw-collapsible` 折叠、章节折叠与参考文献 | [目录、折叠与引用](/content/toc) |
| `notices.css` | `mw-message-box`、`cdx-message`、`ambox` 与顶部消歧义提示（hatnote） | [消息框](/content/notices) |
| `catlinks.css` | 页面底部分类栏，以及页面指示器、`hlist`、`navbox` 等常用工具类 | [分类栏与杂项](/content/catlinks) |
| `tabber.css` | TabberNeue 标签页外观与变体 | [TabberNeue 标签页](/content/tabber) |
| `forms.css` | 原生表单元素、`mw-ui` / Codex 按钮、OOUI 与源码编辑器 | [表单控件](/content/forms) |
| `special-pages.css` | 差异对比、页面历史、最近更改、搜索结果、通知、Echo 与 Minerva 适配 | [特殊页面](/content/special-pages) |
| `print.css` | 打印样式 | [本页 · 打印](#打印) |

## 全局基底

`root.css` 是 `base/` 目录下的基础样式文件，负责建立全站统一的画布底色与基础交互反馈：

- **页面底色与字体基线**：`root.css` 仅设置 `html` 和 `body` 的画布底色 `--ak-bg-canvas`。正文字体采用 16px 思源黑体与 1.7 行高，连同前景色一起定义在 `scope.css` 的 `body.skin-arknights` 和样式作用域 `.ak-scope` 上。这样做能让独立组件不依赖宿主页面继承，在其他皮肤或站外页面中只需给根节点加上 `.ak-scope` 即可获得一致的排版基线，详见[作用域](/components/scope)。
- **选区与键盘焦点**：文字选中背景使用淡青色 `--ak-selection`。键盘聚焦通过 `:focus-visible` 显示 2px 的 `--ak-focus` 描边，鼠标点击不会出现焦点环；文本类输入框则单独采用聚焦青框与淡青光环，详见[表单控件](/content/forms)。
- **滚动条样式**：采用细滚动条（`scrollbar-width: thin` / 8px），颜色取自 `--ak-scrollbar`。
- **尊重减弱动效**：当系统开启「减弱动画效果」（`prefers-reduced-motion: reduce`）时，所有动画与过渡时长都会压缩至 `0.01ms`，让元素直接落到终态。详见[无障碍规范 · 尊重系统偏好](/foundations/accessibility#尊重系统偏好)。

::: details 实现细节：模块加载顺序与减弱动效处理
- 在 MediaWiki 中，`root.css` 位于 `skins.akds.base` 模块中。皮肤样式模块按模块名字母序输出，因此 `skins.akds.base` 排在最前面，仅次于 `bridge-codex.css` 和 `base/skin-assets.css` 两个纯 CSS 变量文件。
- 减弱动效时特意将时长设为 `0.01ms` 而非 `animation: none`，是为了确保 `animationend` 等事件仍能正常派发，避免依赖动画结束事件的脚本卡死。相应地，业务代码也不应将 CSS 动画当作计时器使用，因为减弱动效模式下动画会立即结束。
:::

<CssSelectors :files="['base/root.css']" />

## 打印

打印页面时会自动切换为白底黑字，表格表头改为浅灰色，链接回退为继承色并显示下划线。编辑段落链接、带有 `.noprint` 的元素、分类栏、页面状态指示器以及正文内联目录均不会打印。

页眉、侧栏、目录导轨、页脚、动作按钮与回到顶部等皮肤骨架元素的打印隐藏规则定义在 `chrome/responsive.css` 中，见[皮肤骨架 · 打印](/chrome/responsive#打印)。

<CssSelectors :files="['base/print.css']" />
