<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 页眉

页眉在深色「终端」与浅色「档案」两套主题下始终保持为**黑色「终端」顶栏**，延续《明日方舟》官网导航栏与游戏主界面顶栏「深色框架 + 明暗内容」的视觉结构。

页眉配色不跟随页面主题变化，而是统一读取 `--ak-chrome-*` 变量。你可以试着切换文档站右上角的外观模式，观察页眉始终保持稳定深色。

::: details 页眉配色如何独立于明暗主题
为了让页眉内部的按钮、搜索触发器、头像、徽标与菜单卡片自动呈现深色顶栏配色，而无需逐一覆写样式，样式表分两步隔离了颜色继承：

1. `tokens.css` 先将完整的**暗色主题变量**挂载到 `.ak-header` 上，确保未显式重映射的变量（如画布底色、状态色、红链、文本选区、阴影等）不会从 `:root` 继承浅色主题的值；
2. `chrome/header.css` 再将页眉独有的语义变量映射到 `--ak-chrome-*`（如 `--ak-fg` → `--ak-chrome-fg`、`--ak-bg-surface` → `--ak-chrome-bg-solid`、`--ak-accent` → `--ak-theme-accent`）。
:::

<SkinFrame :height="420" highlight=".ak-header" />

## 视觉与核心构件

- **半透明黑玻璃**：背景采用均匀的 `rgba(8, 9, 10, .9)` 与 1px 底部亮线收边，不做横纵向渐变。活动头图与滚动经过的正文都在玻璃下方均匀透出，由高不透明度稳定保证文字可读性（详见[头图与活动主题](/chrome/theming)）。
- **右侧半调网点**：从右缘向左渐隐，铺在右侧工具区背后，可通过 `--ak-chrome-texture` 调整强度或关闭。
- **品牌标语与悬停态**：副标语（`ARKNIGHTS WIKI`）与交互悬停态使用活动主色 `--ak-theme-accent`。
- **搜索触发器**：左端为活动主色实底的图标块（页眉中唯一一块主色实底），主体输入框使用更亮的 `--ak-chrome-field`（白色 16% 不透明度），搭配加强边框 `--ak-chrome-line-strong` 与 `--ak-chrome-fg-2`，确保在深色顶栏中一眼可辨。页眉内其他控件仍沿用常规浅底 `--ak-bg-surface-2`（白色 7%），互不干扰；打开面板时边框变为活动主色、底色压暗，无 JS 环境下自动回退为原生搜索表单（见[搜索面板](/chrome/search)）。
- **通知与头像**：通知未读数徽标采用黄色次强调色（红色留给高危警报与 NEW 标记）；头像为方形细框；页眉中的链接不区分已访问状态。

::: details 为什么默认不开启毛玻璃（backdrop-filter）？
`--ak-chrome-backdrop` 默认为 `none`。在黑玻璃不透明度高达 `0.9` 时，背景模糊仅能透出约一成（整屏截图逐像素均差仅约 `1.4/255`），肉眼几乎难以察觉；但吸顶页眉一旦开启 `backdrop-filter`，浏览器每一帧滚动都需要重新模糊底层画面，是 GPU 开销最重的一项，现网实测曾引发首页顶部滚动卡顿。只有在活动主题主动调低 `--ak-chrome-bg` 透明度、确实需要毛玻璃质感时，才建议开启。
:::

## 三列对齐布局

在桌面宽度（`≥ 1120px`）下，页眉主行采用三列网格 `var(--ak-sidebar-w) minmax(0, 1fr) auto`，与下方 `.ak-layout` 共享相同的列宽与间距，成为三列版面各自的「列头」：

- **左列**：站点品牌与标语，对齐左侧导航栏；
- **中列**：搜索触发器（最宽 `560px`），左缘与页面面包屑和主标题对齐；
- **右列**：工具区（阅读设置 · 通知 · 用户菜单），右缘与右侧目录栏对齐。

**页眉不重复放置站点主导航**：站点主导航与侧栏首个分组完全一致，不存在「页眉可见但侧栏不可见」的断点，重复放置只会导致两处激活态冲突。导航统一由左侧栏承担，MediaWiki 的 `data-portlets-first` 也只在侧栏渲染一次（见[页面骨架结构 · 门户与页面动作簇规则](/guide/skin-template#门户与页面动作簇规则)）。

## 用户菜单与阅读设置

### 用户菜单（`#p-personal`）

用户菜单采用原生 `<details>` 折叠结构（`.ak-dropdown > details > summary.ak-header__user + .ak-menu.ak-header__user-card`），位于页眉子树内，自动继承页眉配色，包含三个区块：

1. **身份抬头（`a.ak-menu__head#pt-userpage`）**：头像（无头像时展示 `#i-user` 图标）+ 用户名 + CSS 绘制的右向箭头。整块区域即为用户页链接，下方个人工具列表不再重复列出同名条目。
2. **界面设置（`#p-user-interface-preferences`）**：承载 ULS 语言切换等界面选项，侧栏不再保留旧版 Languages 分组。
3. **个人工具**：讨论页、参数设置、监视列表与退出等个人入口。

<SkinFrame :height="420" state="user" caption="用户菜单：顶部身份抬头直达用户页，下方分为界面设置与个人工具" />

### 阅读设置入口（`a.ak-header__prefs`）

位于通知铃铛左侧，使用 `36px` 眼镜图标按钮（`i-glasses`）。点击后在桌面与平板端拉下「阅读设置」下拉面板，在手机端弹出居中模态层，集中管理**外观切换**、**章节折叠**、**字号**与**表格字号**；无 JS 环境下作为普通链接跳转至 `Special:ReadingPreferences`（详见[阅读设置](/chrome/prefs)）。

将原本常驻页眉的三格外观开关收纳进阅读设置后，工具区保持简洁，仅保留「眼镜 · 通知 · 用户」三项。

<SkinFrame :height="420" state="prefs" caption="阅读设置面板：由页眉眼镜图标拉下，集中管理外观、章节折叠与字号" />

### 独立外观开关组件

虽然页眉不再常驻三格外观开关，但 `chrome/theme-toggle.css` 仍作为独立组件保留，供活动专题页或小工具按需使用。开关提供跟随系统、档案（浅色）、终端（深色）三态，对应 MediaWiki 1.43 的 `skin-theme-clientpref-os | day | night`，使用 `button[data-theme]` 与 `.is-active` 标记选中项。

```html demo bare
<div class="ak-header" style="position:relative;padding:14px 16px">
  <div class="ak-theme-toggle" role="group" aria-label="外观">
    <button data-theme="os" title="跟随系统"><svg><use href="#i-monitor"/></svg></button>
    <button data-theme="light" title="档案模式（亮）"><svg><use href="#i-sun"/></svg></button>
    <button data-theme="dark" title="终端模式（暗）"><svg><use href="#i-moon"/></svg></button>
  </div>
</div>
```

上方示例外层包裹了 `.ak-header` 以获取深色页眉配色，点击可实时切换示例区的明暗外观。

## 窄屏适配

页眉在**所有视口宽度下都保持单行吸顶**，不会随页面滚动隐藏。这既保证各入口在任意阅读位置都触手可及，也让粘性表头、粘性侧栏、头图定位与标题锚点只需统一按 `--ak-header-h` 预留偏移量，不再产生多层顶栏相互遮挡的问题。

| 视口范围 | 页眉形态 | 入口与交互变化 |
|---|---|---|
| **1120 – 1399px** | 三列网格（与 `≥ 1400px` 相同） | 侧栏仍在左列；「本页目录」作为独立按钮位于正文右上角，不进入页眉（见[文章目录](/chrome/toc)）。 |
| **640 – 1119px** | Flex 单行：`» 菜单 · 品牌 · 搜索 · ⋮` | 左侧新增「菜单」按钮拉出侧栏抽屉，使用双右箭头图标（`i-menu`）指向左侧抽屉，用 `font-size: 0` 隐藏文字并保留无障碍名。阅读设置、通知与用户菜单收进右侧 `⋮` 拉下的工具卡片。 |
| **≤ 639px（手机）** | 高度 `52px`，纯图标：`» 菜单 · 品牌 ····· 本页目录 · 搜索 · ⋮` | 隐藏英文标语，搜索框收为图标按钮；320px 极窄屏也可排下。「本页目录」图标（`label.ak-local-nav__toc`）仅在此宽度出现在页眉中，采用三个 4px 方点列表图标，打开时变为活动主色（强制色模式下使用系统文字色 / Highlight），浮层紧贴页眉下沿。 |

在 `< 1120px` 下，点击右侧 `⋮` 拉下的工具卡片紧贴页眉右下沿（宽度随内容自适应，最窄 `240px`，最宽在视口两侧各留一个页边距），支持内部滚动且不锁定主页面滚动。卡片顶部一行排列眼镜与通知图标（徽标照旧显示在铃铛右上角），下方直接平铺展开用户菜单——隐藏原 `summary` 按钮，由身份抬头直接作为段落起始。

<SkinFrame :width="1024" :height="560" state="nav" caption="1024px 视图：» 菜单 · 品牌 · 搜索 · ⋮，工具与用户菜单收纳在右侧卡片中" />

<SkinFrame :width="390" :height="560" state="toc" caption="390px 手机视图：全图标单行页眉，点击目录图标在页眉下沿拉出浮层" />

::: details 单行排布、不复制 DOM 与纯 CSS 开合实现细节
- **并入单行而不改模板**：移动端专用的 `.ak-local-nav` 与主行 `.ak-header__inner` 均设置 `display: contents`，两组子项直接排进 `.ak-header` 同一行。
- **工具区零 DOM 复制**：桌面端 `.ak-header__screen` 使用 `display: contents`，子项直接参与三列网格；`< 1120px` 时切换为 `position: absolute; top: 100%` 的下拉卡片，Echo 徽标与 `#p-personal` 全局只有一份 DOM，不会产生重复 ID。
- **纯 CSS 复选框开合**：`⋮` 工具卡片由 `input.ak-nav-cb` 与 `label.ak-header__burger`（三个方点 `⋮` 切换为 `×`，避免与导航汉堡图标混淆）经 `~` 兄弟选择器联动，因此主行 DOM 顺序固定为 `logo · search · search-toggle · nav-cb · screen · burger`。
- **视觉排序与键盘顺序**：窄屏通过 CSS `order` 将「菜单」排在最左、`⋮` 排在最右；键盘 Tab 序保持 DOM 原顺序，无需修改模板。
- **JS 收尾与展开兼容**：JS 负责在按 `Esc`、点击卡片外（需放行 `.ak-nav-cb`，因为点击 `label` 会向复选框补发一次 click 事件）、点击页内链接或窗口拉宽回桌面端时收起卡片。在 `< 1120px` 下，脚本自动为用户菜单 `<details>` 设 `open`（回到桌面端再合上）；无 JS 时通过 `::details-content` 纯 CSS 展开，旧内核浏览器平滑回退为点击展开。
:::

## 下拉浮层规范

页眉工具区拉出的所有浮层——包括阅读设置面板、Echo 通知弹层、用户菜单，以及从用户菜单触发的 ULS 语言菜单——属于同一视觉家族，遵循以下四条统一规范：

1. **全主题保持深色页眉配色**：它们是深色页眉的视觉延伸，而非正文内容区。同一排图标拉下的卡片不应一张深一张浅，在阅读设置面板中切换明暗主题时面板自身也不应跟着翻色。
2. **统一外框与对齐**：沿用 `.ak-menu` 规范（1px 边框 + 大阴影、不画顶部亮线、不带指向图标的小三角，保持直角风格），顶边紧贴页眉底线，右缘与工具区右缘对齐。
3. **通过触发图标指示展开态**：当前哪一项处于展开状态，由对应的触发图标保持悬停底色来表示（如眼镜按钮 `.is-open` / `[aria-expanded]`、用户菜单 `details[open]`），避免相邻图标使用小三角时指向含糊。
4. **严格字号层级**：卡片基准字号为 `--ak-fs-sm`（14px），抬头为 14px 粗体，时间戳与次要操作使用 `--ak-fs-xs`（12px），避免 `em` 嵌套产生非整数像素字号。

**例外说明**：页面居中显示的[搜索面板](/chrome/search)与属于侧栏延伸的[侧栏飞出菜单](/chrome/sidebar)不归属页眉，它们跟随页面当前的明暗主题配色。

::: warning 宿主挂载在 body 末尾的浮层适配（Echo / ULS 等）
用户菜单位于 `.ak-header` DOM 子树内，自动继承深色页眉配色；阅读设置面板位于 `</header>` 之外，但 `tokens.css`（构建脚本中的 `CHROME_SELECTOR`）与 `chrome/header.css` 已将 `.ak-prefs-panel` 与 `.ak-header` 列在同一组选择器中。

如果皮肤宿主动态生成的浮层挂载在 `<body>` 末尾（例如 Skin:Arknights 中的 Echo 通知弹窗、ULS 语言菜单与语言设置），**必须在宿主样式中为它们的选择器依次补充三段声明**：

1. **完整的暗色主题变量**：切勿只复制页眉重映射，否则未点名的变量（例如 Echo 通知组引用的 `--background-color-neutral-subtle` → `--ak-bg-canvas`）在浅色主题下会回退为浅灰底，压在白字下方导致难以辨认。
2. **页眉语义变量重映射**：与 `chrome/header.css` 保持一致（其中已包含链接色与禁用文字色，供浮层内的说明链接与禁用按钮使用）。
3. **重新声明 Codex 桥接变量**：`bridge-codex.css` 中的自定义属性在 `:root` 声明处即已求值，不会随着子树内部的 `--ak-*` 重映射自动重新计算，因此在浮层选择器上必须重新声明一次 Codex 桥接。
:::

## DOM 结构与 CSS 参考

```html
<header class="ak-header">
  <div class="ak-header__inner">
    <a class="ak-header__logo" href="…"><img src="…" alt=""><span class="ak-header__wordmark">PRTS<small>ARKNIGHTS WIKI</small></span></a>
    <form class="ak-header__search ak-search" id="searchform" role="search">…</form>   <!-- 有 JS 时替换为 button.ak-search-trigger -->
    <button class="ak-btn ak-btn--icon ak-header__search-toggle ak-only-mobile" aria-label="搜索">…</button>
    <input type="checkbox" id="ak-nav-toggle" class="ak-nav-cb">
    <div class="ak-header__screen" id="ak-nav-screen">
      <div class="ak-header__tools">
        <a class="ak-btn ak-btn--icon ak-header__prefs" href="Special:ReadingPreferences" aria-haspopup="dialog" aria-controls="ak-prefs-panel">…</a>
        <button class="ak-btn ak-btn--icon ak-header__bell" aria-label="通知">…<span class="ak-badge">3</span></button>
        <div class="ak-dropdown ak-header__user-menu"><details><summary class="ak-btn ak-btn--ghost ak-header__user">…</summary><div class="ak-menu ak-menu--right ak-header__user-card">…</div></details></div>
      </div>
    </div>
    <label class="ak-header__burger" for="ak-nav-toggle">…</label>
  </div>
  <div class="ak-local-nav">   <!-- <1120px 显示，经 display:contents 并入页眉同一行 -->
    <button type="button" class="ak-local-nav__btn ak-local-nav__menu" aria-controls="ak-sidebar" aria-expanded="false">…菜单</button>
    <label class="ak-local-nav__btn ak-local-nav__toc" for="ak-toc-toggle" title="本页目录"></label>   <!-- 仅 ≤639px 显示，联动正文 .ak-toc-dock 中的复选框 -->
  </div>
</header>
<dialog class="ak-menu ak-menu--right ak-prefs-panel" id="ak-prefs-panel">…</dialog>   <!-- 位于页眉外，共享页眉配色 -->
```

<CssClasses :files="['chrome/header.css', 'chrome/local-nav.css', 'chrome/theme-toggle.css', 'chrome/prefs.css']" />

<CssSelectors :files="['chrome/header.css', 'chrome/local-nav.css', 'chrome/theme-toggle.css', 'chrome/prefs.css']" />
