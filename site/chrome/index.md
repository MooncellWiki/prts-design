<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 皮肤骨架

皮肤骨架涵盖正文以外的所有页面框架区域：页眉、活动头图、侧栏导航、页面头、文章目录、正文白纸容器、分类栏位置、页脚与悬浮搜索面板。

这部分 DOM 由 MediaWiki 的 `skin.mustache` 模板统一输出，普通词条编辑与 Wiki 模板无法直接修改。对应样式位于 `packages/css/src/chrome/`，在所有基础与通用组件样式之后加载，因此可以直接覆盖 `.ak-btn`、`.ak-menu`、`.ak-fab` 等组件在骨架中的局部表现（详见[资源模块与加载顺序 · CSS 层叠顺序](/guide/resourceloader#css-层叠顺序)）。

骨架布局随视口宽度动态切换：宽屏采用三栏排布，中等宽度将目录收拢为正文右上角的独立按钮，窄屏把侧栏收进左侧抽屉，手机端则呈现为纯图标单行页眉。下方的交互预览按选定视口宽度完整排版并缩放进文档列，支持正常滚动、点击与切换；顶部「示例活动主题」开关的效果说明见[头图与活动主题](/chrome/theming)。

<SkinFrame :height="960" />

## 骨架结构与模块索引

皮肤骨架的 DOM 约定与 `skin.mustache` 一一对应，完整的 MediaWiki 模板数据映射请查阅[页面骨架结构 · DOM 结构总览](/guide/skin-template#dom-结构总览)：

```text
body.skin-arknights
  a.ak-skip                                  跳到内容（键盘聚焦可见）
  header.ak-header                           黑色「终端」顶栏，全宽单行
    .ak-header__inner                        品牌 · 搜索 · 工具（阅读设置 / 通知 / 用户菜单）· ⋮
    .ak-local-nav                            菜单（<1120px）与本页目录（≤639px），并入页眉同一行
  div.ak-keyart > .ak-keyart__inner          活动头图（配置活动主题后显现，垫在版面背后）
  .ak-layout                                 两列主体布局：侧栏 + 主内容列
    aside.ak-sidebar#ak-sidebar              左侧站点导航（标准门户或 #MenuSidebar 多层树）
    main.ak-main#content
      .ak-main__inner
        header.ak-page-header                页面头：面包屑 · 指示器 · h1 标题与动作簇
        .ak-toc-dock > aside.ak-toc#ak-toc   文章目录（宽屏停靠右侧导轨，窄屏转为按钮与浮层）
        .ak-body#bodyContent                 正文白纸容器
          .mw-body-content                   MediaWiki 内容样式作用域起点
          .ak-body-foot                      最后编辑时间与版权声明
        #catlinks                            分类栏（位于白纸之外、紧贴其下）
  footer.ak-footer                           深色页脚
  button.ak-fab                              回到顶部悬浮按钮（≥1120px）
```

| 负责区域 | 样式文件 | 详细文档 |
|---|---|---|
| 页面外壳：`body.skin-arknights`、跳转链接、`.ak-sr-only` | `shell.css` | 本页 |
| 两列网格布局与目录导轨留白 | `layout.css` | 本页 |
| 正文白纸容器与页底信息行 | `body.css` | 本页 |
| 特殊页面的正文内边距调整 | `special-pages.css` | 本页 |
| 页眉、窄屏局部入口与独立外观开关 | `header.css` · `local-nav.css` · `theme-toggle.css` | [页眉](/chrome/header) |
| 阅读设置面板与独立设置表单 | `prefs.css` | [阅读设置](/chrome/prefs) |
| 头图、画布底纹与活动主题示例 | `keyart.css` · `demo-theme.css` | [头图与活动主题](/chrome/theming) |
| 侧栏导航、多层折叠树与悬停飞出 | `sidebar.css` · `sidebar-tree.css` | [侧栏导航](/chrome/sidebar) |
| 面包屑、页面标题与动作簇 | `page-header.css` | [页面头](/chrome/page-header) |
| 文章目录导轨、浮动按钮与浮层 | `toc.css` | [文章目录](/chrome/toc) |
| 页脚与徽章图标 | `footer.css` | [页脚](/chrome/footer) |
| 悬浮搜索面板 | `search-palette.css` | [搜索面板](/chrome/search) |
| 全站断点与打印样式（必须最后加载） | `responsive.css` | [响应式布局](/chrome/responsive) |

::: tip 关于 `demo-theme.css`
`demo-theme.css` 是一份用于预览站与文档站演示的示例小工具样式，不会打包进 `chrome/index.css` 或 `skin.json`。
:::

## 页面布局

`.ak-layout` 始终只有两列：左侧导航栏（宽度 `--ak-sidebar-w`）与主内容列。

右侧的目录导轨**并非网格的第三列**，而是由主列 `.ak-main` 的右内边距（`--ak-toc-w + --ak-gutter`）预留出来的空间。这种做法让 `aside.ak-toc` 在 DOM 结构上紧跟页面标题、归属于当前页面，宽屏时定位到右侧导轨，窄屏时原地收拢为按钮加下拉浮层，无需维护两份目录 DOM。

整页容器最宽为 `1680px`，超宽屏时居中并在两侧留白；页眉与页脚共享相同的 `1680px` 容器宽度，保证上下左右边缘对齐。阅读列的最大宽度 `--ak-content-max` 由主列上限减去目录导轨内边距自然得出，`.ak-main__inner` 上不再单独加锁。完整断点体系见[尺寸、动效与层级 · 布局与断点](/foundations/size#布局与断点)。

<TokenTable prefix="size.layout" />

| 布局修饰类 | 作用与适用场景 |
|---|---|
| `.ak-layout--no-toc` | 无目录页面使用：取消右侧导轨留白，正文扩展至「阅读列 + 导轨」总宽，右缘与有目录页面及页眉工具区保持对齐。适用于一览表、工具页等无章节标题的页面，避免超宽屏右侧留出一条空缺。 |
| `.ak-layout--wide` | 解除整页 `1680px` 与阅读列宽度限制，供超宽数据表或整页交互工具使用。 |
| `.ak-layout--reading` | 居中单栏阅读版式（预留修饰类，当前暂无页面启用；启用时需为页眉单独配置对齐列宽）。 |

## 正文白纸与页面外壳

### 正文容器（`.ak-body`）

- **标准白纸容器**：`.ak-body` 是一张浅色表面卡片（底色 `--ak-bg-surface`、1px 细边框、内边距 `24px / 32px`），内部包裹 `.mw-body-content`。
- **平铺模式（`.ak-body--flat`）**：移除白纸边框与内边距，供首页等自行控制网格排版的页面使用。该模式下正文在各断点均不会套用白纸内边距或贴边负外边距，与页眉保持一致的水平页边距。
- **页底信息与分类栏**：纸张底部的 `.ak-body-foot` 对应 MediaWiki 的 `#footer-info`，展示等宽数字格式的最后编辑时间与版权声明；分类栏 `#catlinks` 放在白纸外部、紧贴其下。
- **特殊页面**：`Special:` 命名空间及搜索页的正文内边距收窄至 `20px`（`special-pages.css`）。

### 页面外壳（`shell.css`）

- **页脚贴底**：`body.skin-arknights` 采用纵向 Flex 布局，页脚设置 `margin-top: auto`，即使页面内容很短，页脚依然停留在视口底部。
- **跳到内容（`.ak-skip`）**：默认移出视口外，仅当键盘按 `Tab` 聚焦时在左上角以主色实底显现。
- **仅屏幕阅读器可见（`.ak-sr-only`）**：在视觉上隐藏文字但保留读屏与快捷键能力，用于当前页签状态与纯图标按钮的名称。

## CSS 参考

<CssClasses :files="['chrome/shell.css', 'chrome/layout.css', 'chrome/body.css']" />

<CssSelectors :files="['chrome/shell.css', 'chrome/layout.css', 'chrome/body.css', 'chrome/special-pages.css']" />
