<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 响应式布局

皮肤骨架的全部断点规则集中在 `chrome/responsive.css` 中，并在所有骨架样式之后最后加载（详见[资源模块与加载顺序 · CSS 层叠顺序](/guide/resourceloader#css-层叠顺序)），确保移动端样式以及 `prefers-reduced-motion` 等系统偏好规则（见[无障碍规范 · 尊重系统偏好](/foundations/accessibility#尊重系统偏好)）能够稳定覆盖默认样式。

断点划分与 MediaWiki Codex 保持一致（`640px` / `1120px` / `1680px`），并额外增设 `1400px` 控制右侧目录导轨的显隐（完整变量见[尺寸、动效与层级 · 布局与断点](/foundations/size#布局与断点)）。

## 各视口断点表现

| 视口宽度 | 页眉 | 侧栏导航 | 目录与回到顶部 | 正文与其他区块 |
|---|---|---|---|---|
| **≥ 1680px** | 三列对齐网格，整体限宽 `1680px` 居中 | 固定左栏 `200px`（不随超宽屏继续加宽，避免挤窄正文） | 右侧导轨 `200px`；右下角显示「回到顶部」 | 版面居中，两侧留白 |
| **1400 – 1679px** | 三列对齐网格 | 固定左栏 `200px` | 右侧导轨 `200px`（与侧栏等宽对称）；右下角显示「回到顶部」 | 标准三栏排布，正文居中 |
| **1120 – 1399px** | 与 `≥ 1400px` 完全一致 | 收窄至 `176px`（省出空间留给正文） | 收拢为正文右上角独立按钮与下拉浮层（首项含「回到顶部」，展开时右下角按钮退让）；右下角「回到顶部」保留 | 取消右侧导轨留白 |
| **640 – 1119px** | Flex 单行：`» 菜单 · 品牌 · 搜索 · ⋮`，工具收入 `⋮` 卡片 | 转为左侧滑出抽屉 | 维持正文右上角按钮与下拉浮层；隐藏右下角「回到顶部」（由目录浮层首项承担） | 正文白纸内边距收窄至 `20px` |
| **≤ 639px（手机）** | 高度 `52px`，纯图标：`» 菜单 · 品牌 · 目录 · 搜索 · ⋮`，隐藏标语 | 左侧滑出抽屉 | 入口并入页眉图标，展开全宽浮层并锁滚动；无右下角按钮 | 页边距 `16px`；标题字号整体降一级（h1 `26px` / h2 `22px` / h3 `18px`，见[字体与排版 · 字号阶梯](/foundations/typography#字号阶梯)）；白纸左右贴边；动作簇仅留图标；页脚两列；`wikitable` 自动横向滚动；缩略图取消浮动 |

无论在哪个视口宽度下，页眉始终保持单行吸顶、不随滚动收起（详见[页眉 · 窄屏适配](/chrome/header#窄屏适配)与[文章目录](/chrome/toc)）。

<SkinFrame :width="1280" :height="720" caption="1280px 视图：侧栏收窄至 176px，目录变为正文白纸右上角的独立按钮" />

<SkinFrame :width="768" :height="720" caption="768px 视图：侧栏收进左侧抽屉，页眉切换为单行「» 菜单 · 品牌 · 搜索 · ⋮」" />

<SkinFrame :width="390" :height="760" caption="390px 手机视图：纯图标单行页眉，正文白纸左右贴边" />

## 滚动锁

**只有带有全屏遮罩或占满屏幕宽度的浮层才会锁定主页面滚动**，具体包括三类：

- 窄屏侧栏抽屉（`< 1120px`）；
- 手机端全宽目录浮层（`≤ 639px`）；
- 模态对话框（`data-dialog-open` 打开的 `.ak-dialog` 与 Vue `AkDialog`）。

上述浮层共用同一套引用计数锁 `window.akdsScrollLock(owner, on)`：当多个浮层叠加打开时，必须全部关闭才会恢复页面滚动。

**无遮罩的局部浮层不锁页面滚动，也不设置 `overscroll-behavior: contain`**：包括平板目录浮层（`640 – 1399px`）、页眉 `⋮` 工具卡片、下拉菜单（`.ak-menu`）以及桌面侧栏导轨与飞出层（`.ak-flyout`）。这是因为当这些区域自身没有溢出或已经滚到底部时，`overscroll-behavior: contain` 依然会吞掉滚轮事件，导致鼠标悬停在浮层上时主页面完全滚不动。

::: details 滚动锁的跨浏览器实现细节
1. **首选 `html.ak-scroll-lock { overflow: hidden }`**：相比将 `body` 设为 `position: fixed` 的传统方案，不会导致页面跳回顶部；
2. **避免页面左右跳动**：在显示实体滚动条的系统（如 Windows 或开启「始终显示滚动条」的 macOS）上，同步启用 `scrollbar-gutter: stable` 保持滚动条占位；不支持 `scrollbar-gutter` 的旧桌面浏览器自动退回拦截 `wheel`、`touchmove` 与翻页键；
3. **适配 iOS 触摸滚动**：iOS Safari 中仅靠 `overflow: hidden` 拦不住背景触摸滚动，脚本会额外拦截 `touchmove` 事件，同时放行抽屉或浮层内部的可滚动容器。
:::

## 打印

打印页面时（`@media print`），皮肤骨架自动隐藏所有导航与辅助元素：页眉（含「菜单」与「本页目录」按钮）、活动头图、侧栏导航、文章目录（含目录按钮）、页脚、页面动作簇与「回到顶部」按钮。整体布局退回单列，正文白纸容器去除边框与内边距。

正文内容区域的打印规则（隐藏编辑段落链接、分类栏、状态指示器，并为链接恢复下划线）由 `base/print.css` 负责，详见[MediaWiki 内容样式 · 打印](/content/#打印)。

## CSS 参考

<CssSelectors :files="['chrome/responsive.css']" />
