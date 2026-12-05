<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 侧栏导航

左侧栏是站点**唯一的主导航区域**（页眉不重复放置主导航）。条目视觉语言与目录、搜索面板及下拉菜单保持一致：常规条目采用次要文字色，悬停显现浅底与灰色左条，当前页采用 2px 青色左条、淡青底色与加粗文字。分组标题为大写 overline 小标签，左侧配 2px 活动主色条，随活动主题自动换色。

<SkinFrame :height="760" highlight=".ak-sidebar" />

## 两种导航内容来源

`chrome/sidebar.css` 同时适配标准 MediaWiki 门户和 prts.wiki 现网的 `#MenuSidebar` 结构，两者共享同一套外观：

1. **标准 `MediaWiki:Sidebar` 门户**：结构为 `.ak-portlet > h3.ak-portlet__title + ul`。首个门户支持 `.ak-portlet--grid` 两列网格排布；添加 `.ak-portlet--collapsible` 可让整组支持就地折叠（标题右侧提供 `+ / −` 切换钮，如上方预览左上的演示分组）。
2. **现网 `div#MenuSidebar`**：prts.wiki 现网侧栏由 wikitext 生成并注入页面，新皮肤无需修改现网 wikitext 即可直接渲染（皮肤侧对接方式见[页面骨架结构 · 兼容现网 `#MenuSidebar` 侧栏](/guide/skin-template#兼容现网-menusidebar-侧栏)）：

```text
div#MenuSidebar
  ul > li > a                       无标题的首组（首页 / 支持我们 / 反馈与建议）
  p                                 分组标题（热门页面 / 菜单 / 探索 / 管理与编辑）
  ul > li > b + ul > li > a         '''粗体''' 表示包含子级的分组项
  … 支持任意嵌套深度
```

在样式映射上，`.ak-sidebar p` 等同于 `.ak-portlet__title`，`li > b` 与 `li > a` 共享行样式，`li > ul` 自动缩进并默认折叠，`li.mw-empty-elt` 自动隐藏，`a.selflink` 高亮为当前页。

::: details 现网 MenuSidebar 迁移、角标对齐与 Vector 兼容写法
- **清理已退役的分组**：旧版末尾的「Languages」（已整合进页眉用户菜单「界面设置」）与「工具」（已迁至页面头「更多」菜单）在新皮肤中已退役，建议从 `MediaWiki:MenuSidebar` 中移除。骨架依然保留 `#mw-panel` 与 `#p-tb` 的 ID，现网搬运侧栏的旧脚本无需修改即可正常工作。
- **NEW 角标对齐**：建议将现网内联样式的 `NEW` 角标替换为 `.ak-tag.ak-tag--sm.ak-tag--new`。若旧皮肤尚未下线、需保留内联样式，请补充 `vertical-align: .1em`（10px 角标默认按基线对齐，会比 14px 中文视觉中线偏低约 1.7px，且 `vertical-align: middle` 无法修正）。
- **仅对 Vector 输出的条件条目**：现网侧栏中部分条目在新皮肤里另有去处，例如「复制短链接」已移至[页面头 · 标题](/chrome/page-header#标题)末尾，「常用代码」「编辑指南」「探索」已移入页脚链接列。推荐在服务端按皮肤过滤，而非用 CSS 隐藏：
  1. `VectorMenuSidebar ≥ 0.1.0` 优先读取 `MediaWiki:MenuSidebar-vector`，该页只需写一行 <code v-pre>{{MediaWiki:MenuSidebar|vector=1}}</code>；
  2. 共用页 `MediaWiki:MenuSidebar` 用 <code v-pre>{{#if:{{{vector|}}}|…}}</code> 包裹仅限 Vector 显示的项。Skin:Arknights 直接解析该页时 <code v-pre>{{{vector|}}}</code> 为空，不会输出多余条目。
  3. **列表条件行必须接在上一行末尾**（如 <code v-pre>*上一项{{#if:{{{vector|}}}|*只给 Vector 的项}}</code>）：如果单独另起一行，条件不成立时残留的空行会把列表拆断成两个 `<ul>`。精简侧栏长度也有助于首屏在有头图露出段时完整落入视口。
:::

## 多层树与交互形态

无外部依赖的 `sidebar-tree.js`（皮肤与预览共用，内置 `MutationObserver` 自动接管异步注入的内容）会将 `.ak-sidebar` 内任意深度的 `li > ul` 幂等增强为可交互的树结构：

```text
li.ak-tree__branch[.is-open][.is-current-path]
  > (a | b | span).ak-tree__label          原有标签（非链接时点击整行亦可触发切换）
  > button.ak-tree__toggle[aria-expanded][aria-controls][aria-labelledby]
  > ul.ak-tree__list
```

同一份 DOM 根据设备与视口宽度自动在两种形态间切换（窗口跨过 `1120px` 时平滑切换，`.is-open` 始终保留在 DOM 上；无 JS 环境下所有层级默认展开）：

### 1. 桌面悬停飞出模式（`≥ 1120px` 且支持精确悬停）

侧栏自动挂上 `.is-flyout`，子级不在侧栏内就地展开，从而保持侧栏高度紧凑，在矮屏幕上也只需滚动很短一段。切换钮采用**右向箭头**，指示子项从右侧展开。

- **悬停展开与点击钉住**：鼠标悬停分支时，右侧弹出 `.ak-flyout` 面板展示其全部子层级（`position: fixed` 挂载在 `body` 下，不受侧栏滚动裁切，采用与 `.ak-menu` 一致的细框与大阴影），移开即收起。点击切换钮或非链接标签可将飞出层钉住，再次点击、按 `Esc` 或点击页面空白处收起。
- **跟随滚动**：页面或侧栏滚动时，无论是悬停态还是钉住态的飞出层都会紧随对应行移动，直到该行滚出侧栏可见范围才自动收起；超长飞出层从页眉下沿起内部滚动。
- **键盘导航**：在切换钮上按 `Enter` / `Space` / `→` 打开飞出层并将焦点移入其中；`↑`、`↓`、`Home`、`End` 在项间移动；`Esc` / `←` 收起并退回切换钮；`Tab` 收起后继续向后移动焦点。切换钮的 `aria-expanded` 随状态同步更新。
- **当前页路径**：包含当前页（`a.selflink`、`li.is-active` 或匹配当前地址）的分支加上 `.is-current-path` 淡青高亮，但保持收起不主动弹出。

<SkinFrame :height="900" state="flyout" caption="桌面飞出模式：悬停「档案」在右侧展开完整子项，不拉长侧栏本身的高度" />

### 2. 就地折叠树模式（`< 1120px` 抽屉、无悬停触屏或主动关闭飞出）

当视口窄于 `1120px`、设备不支持悬停，或模板显式设置了 `<aside class="ak-sidebar" data-flyout="off">` / `<html data-akds-flyout="off">` 时，切换为就地展开的折叠树。切换钮图标采用与 Panel、Accordion 统一的 **`+` / `−`**。

- **展开记忆**：点击或按 `←` / `→` 展开与收起，状态持久化在 `localStorage['akds-sidebar-tree']`（按分组标题与标签路径索引；可折叠门户的整组开合使用键名 `portlet:<id>`）。作者可在模板中写 `li.is-open` 设定默认展开，用户操作后以本地记忆为准。
- **当前页自动展开**：包含当前页的分支自动展开并添加 `.is-current-path`。

::: details 吸顶高度自适应与滚动穿透策略
- **首屏限高扣减（`--_y`）**：侧栏导轨吸顶在页眉之下，最大高度为视口剩余高度，超出部分内部滚动。首屏存在活动头图露出段（`--ak-keyart-reveal`，默认 `72px`）时，侧栏尚未到达吸顶位置；`sidebar-tree.js` 会计算侧栏顶部比吸顶线低出的像素值并写入 `--_y`（随滚动和缩放实时更新，吸顶后归零），从最大高度中扣减这一截，确保首屏下缘正好落在视口底边，直接滚动侧栏即可到达底部（无 JS 时向下轻滚页面后同样完整可见）。
- **允许滚轮自然穿透**：桌面侧栏导轨与飞出层没有遮罩，因此刻意不设置 `overscroll-behavior: contain`——当内部滚到底部或本身没有内部滚动条时，滚轮会顺畅带动主页面滚动。只有锁定了主页面的窄屏抽屉才设置 `contain`（详见[响应式布局 · 滚动锁](/chrome/responsive#滚动锁)）。
:::

## 窄屏抽屉与侧栏脚

### 窄屏抽屉（`< 1120px`）

视口低于 `1120px` 时，侧栏转为从屏幕左侧滑出的抽屉（宽度 `min(86vw, 300px)`），由页眉最左侧的「菜单 »」按钮打开。

打开时通过 `html.ak-scroll-lock` 锁定主页面滚动，抽屉内部独立滚动；按 `Esc` 或点击遮罩关闭，并将焦点还给「菜单」按钮。收起态设置 `visibility: hidden`，防止边缘阴影漏进屏幕，同时移出 Tab 序与无障碍树。

<SkinFrame :width="1024" :height="640" state="sidebar" caption="1024px 视图：点击页眉左上「菜单 »」滑出左侧抽屉，自动切换为折叠树形态" />

### 侧栏脚（`.ak-sidebar__foot`）

位于侧栏底部的辅助小字区（用于放置皮肤版本或简短说明），上方以一道细线分隔。

## CSS 参考

<CssClasses :files="['chrome/sidebar.css', 'chrome/sidebar-tree.css']" />

<CssSelectors :files="['chrome/sidebar.css', 'chrome/sidebar-tree.css']" />
