<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 文章目录

`aside.ak-toc` 以**一份 DOM 适配三种视口形态**，无需渲染重复目录。皮肤在 MediaWiki 配置中设置 `toc: false` 以关闭正文内联目录，统一使用核心 `data-toc` 数据（或在静态预览中通过脚本扫描正文标题）渲染该目录。

## 三种视口形态

| 视口范围 | 目录形态 | 位置与交互表现 |
|---|---|---|
| **≥ 1400px（宽屏）** | 右侧常驻导轨 | 绝对定位在 `.ak-main` 右内边距预留的导轨区域，`.ak-toc__inner` 粘性跟随滚动。顶部为 overline 标题、2px 活动主色条与 2px 阅读进度条；当前小节以青色左条与加粗青字高亮，子级仅靠缩进区分，超长标题单行截断。底部通过 `--ak-toc-clear`（默认 `76px`）避让右下角 `.ak-fab` 按钮，避免内滚到底时末项被遮挡；页面不含 `.ak-fab` 时可改回 `var(--ak-space-2)`。 |
| **640 – 1399px（平板与小桌面）** | 浮动按钮 + 下拉浮层 | 收拢为正文右上角一枚 `44px` 反色方形按钮（`label.ak-toc-btn`，方点列表图标，与 `.ak-fab` 同款同列）。页顶时与正文白纸上框线平齐，向下滚动后贴在页眉下沿随行。点击拉出 `360px` 宽的右对齐浮层，最高至视口底部（`100dvh`），内部可滚、无遮罩、不锁定页面滚动。浮层首项提供「回到顶部」；展开时自动隐藏 `.ak-fab`，`< 1120px` 起不再显示 `.ak-fab` 以避免右侧出现两枚悬浮按钮。 |
| **≤ 639px（手机）** | 页眉入口 + 全宽浮层 | 不在正文区放置浮动按钮，目录入口整合进页眉单行中（`label.ak-local-nav__toc`，位于品牌与搜索图标之间）。点击后浮层紧贴页眉下沿并拉满视口宽度（左右各留一个页边距），展开时锁定主页面滚动。 |

<SkinFrame :height="620" :scroll="700" highlight=".ak-toc" caption="1440px 宽屏：右侧常驻导轨，当前小节高亮且阅读进度条随滚动更新" />

<SkinFrame :width="1280" :height="620" highlight=".ak-toc-btn" caption="1280px 视图：目录按钮停靠在正文纸张右上角，不遮挡状态指示器与动作簇" />

<SkinFrame :width="1024" :height="620" :scroll="700" state="toc" caption="1024px 视图：向下滚动后按钮贴在页眉下沿，点击在下方拉出目录浮层" />

<SkinFrame :width="390" :height="620" :scroll="700" state="toc" caption="390px 手机视图：入口并入页眉单行，浮层紧贴页眉下沿并拉满屏幕宽度" />

## 布局设计思路

### 为什么平板与小桌面放在正文区，手机才放进页眉？

目录属于「当前文章」，而非「站点级工具」。在 `640 – 1399px` 宽度下将入口作为独立按钮留在正文右上角，既明确了信息层级，也让 `1120 – 1399px` 的页眉结构与宽屏保持完全一致。

而在 `≤ 639px` 的手机屏幕上，正文右上角放一枚 `44px` 方块会遮挡文章首行末尾的文字；且此时页眉本身就是纯图标单行，将目录图标收入页眉既省空间又不遮正文。

### 为什么使用粘性锚点（`.ak-toc-dock`）而非 `position: fixed`？

`640 – 1399px` 的目录按钮并非直接固定在视口角落，而是挂在紧随页面标题的零高度粘性锚点 `.ak-toc-dock` 上（吸顶位置为页眉下沿再向下 `12px`）：

1. **避免页顶遮挡**：页面位于顶部时，按钮自然停靠在正文白纸右上角，不会像 `fixed` 定位那样盖住页眉正下方的状态指示器与「更多」按钮；
2. **浮层天然跟随**：目录浮层直接相对 `.ak-toc-dock` 绝对定位，随按钮一起停靠或吸顶，无需反复计算屏幕坐标；
3. **恰当的层叠顺序**：`.ak-toc-dock` 的层级设为 `--ak-z-dropdown - 1`，高于正文中的粘性表头，同时低于页面头的「更多」下拉卡片。

## 渐进增强与交互机制

- **无 JS 纯 CSS 开合**：`.ak-toc-dock` 内的 `input.ak-toc-cb`、`label.ak-toc-btn` 与 `aside.ak-toc` 为相邻兄弟元素，通过 `.ak-toc-cb:checked ~ .ak-toc` 实现纯 CSS 开合，不依赖 `:has()`，兼容旧内核手机浏览器。手机页眉里的 `label.ak-local-nav__toc[for=ak-toc-toggle]` 绑定同一个复选框。
- **键盘与无障碍**：复选框视觉隐藏但支持 `Tab` 聚焦和空格切换，焦点轮廓画在目录按钮上；按钮不含文字，无障碍名称写在复选框的 `aria-label` 上，悬停提示由 `label` 的 `title` 提供。
- **子节折叠**：由核心 `data-toc` 渲染的目录中，带子节的一级项右侧提供折叠钮 `button.ak-toc__toggle`（条目较多时默认收起子节）。按钮上的 `+ / −` 符号由两条 CSS 渐变拼成，与侧栏树及 Panel 保持统一，不依赖字体且支持高对比度强制色模式。
- **滚动定位（Scrollspy）**：参考 VitePress 与 Docusaurus，取「基准线以上最后一个可见标题」作为当前项，基准线直接读取每个标题自身的 `scroll-margin-top`，确保点击目录跳转后一定高亮对应条目。页面顶部不高亮，滚到页底高亮末项，并自动跳过已折叠区块或未激活标签页内的标题。

::: details JS 负责的交互收尾与兼容细节
除了生成条目、计算阅读进度与滚动定位，脚本还补齐了四项收尾工作：

1. **自动收起**：点击 `.ak-toc-dock` 外部、按 `Esc`、点击目录条目跳转或视口拉宽回 `≥ 1400px` 时自动关闭浮层。判断「外部点击」时需放行页眉中的 `label.ak-local-nav__toc`，否则点击该图标时会先触发外部关闭，再被 `label` 转发给复选框的 click 事件重新打开。
2. **跨子树状态同步**：脚本将目录开合状态同步为 `html.ak-toc-open`，用于驱动非兄弟元素的状态变化（隐藏 `.ak-fab`、点亮手机页眉目录图标）。无 JS 时通过 `body:has(.ak-toc-cb:checked)` 兜底——**这两条规则必须分开书写**，若合并在同一选择器列表内，不支持 `:has()` 的旧浏览器会整条丢弃规则。
3. **页顶动态限高（`--_y`）**：在 `.ak-toc-dock` 尚未贴住页眉下沿时，脚本将其与页眉的距离写入 `--_y` 并随滚动更新，防止长目录浮层底部超出视口。无 JS 时 `--_y` 默认为 `0`，在页顶展开超长目录只需向下轻滚页面即可完整浏览。
4. **滚动锁**：仅在手机端（`≤ 639px`）展开全宽浮层时锁定主页面滚动（见[响应式布局 · 滚动锁](/chrome/responsive#滚动锁)）。
:::

## DOM 结构与 CSS 参考

```html
<div class="ak-toc-dock">                                       <!-- ≥1400px 不占高度；<1400px 为粘性锚点 -->
  <input type="checkbox" id="ak-toc-toggle" class="ak-toc-cb" aria-label="本页目录" aria-controls="ak-toc">
  <label class="ak-toc-btn" for="ak-toc-toggle" title="本页目录"></label>   <!-- 仅 640–1399px 显示 -->
  <aside class="ak-toc" id="ak-toc" aria-labelledby="ak-toc-label">
    <a class="ak-toc__top" href="#">…回到顶部</a>               <!-- 仅 <1400px 显示 -->
    <div class="ak-toc__inner">
      <div class="ak-toc__title" id="ak-toc-label">目录</div>
      <div class="ak-toc__progress" aria-hidden="true"><i></i></div>   <!-- 宽度绑定 --_p -->
      <ul class="ak-toc__list" data-toc>…</ul>                   <!-- li.is-active 标记当前小节 -->
    </div>
  </aside>
</div>
```

手机端目录入口位于页眉的 `.ak-local-nav` 中（见[页眉 · 窄屏适配](/chrome/header#窄屏适配)）：

```html
<label class="ak-local-nav__btn ak-local-nav__toc" for="ak-toc-toggle" title="本页目录"></label>   <!-- 仅 ≤639px 显示 -->
```

当页面没有目录时，模板应同时省略 `.ak-toc-dock` 与页眉中的目录入口标签（`.ak-layout--no-toc` 仅隐藏前者）。

<CssClasses :files="['chrome/toc.css']" />

<CssSelectors :files="['chrome/toc.css']" />
