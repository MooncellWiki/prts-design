<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 页面头

`header.ak-page-header` 位于正文白纸容器上方，分为上下两行：上行放置面包屑导航（或命名空间小标）与页面状态指示器（`.mw-indicators`），下行放置页面主标题 `h1#firstHeading` 与右侧的**页面动作簇**。

当页面处于主命名空间且没有任何可见指示器时，上行会自动收起、不占垂直空间。即使扩展预先输出了空的指示器容器（例如 Semantic MediaWiki 实体检查在发现问题前为空），上行同样保持收起；一旦脚本事后写入内容，通过 `:has()` 选择器上行会自动显现。

<SkinFrame :height="360" highlight=".ak-page-header" />

## 标题

- **主标题排印**：采用思源黑体 `32px` 800 字重，左侧配有 `8px` 粗青色色条（比正文 `h2` 的 `4px` 更醒目）。手机端随 `--ak-fs-h1` 自动收紧至 `26px`（见[字体与排版 · 字号阶梯](/foundations/typography#字号阶梯)）。
- **外文副名与命名空间前缀**：英文或日文副名放在 `<span class="ak-en">` 中另起一行，以半号灰色大写显示；标题开头的命名空间前缀 `.mw-page-title-namespace` 自动弱化为灰色。
- **命名空间小标（`.ak-page-header__ns`）**：样式与卡片眉题 overline 一致，使用 `--ak-fg-muted` 灰色而不使用青色，遵守「不可点击的纯装饰文字不使用强调色」原则（见[设计理念](/foundations/principles)）。
- **复制短链接按钮（`a.ak-page-heading__shortlink`）**：
  - 紧随标题文字末尾的链条图标（字号为 `h1` 的 `70%`，间距 `.4em`），取代旧版侧栏首组的「复制短链接」。
  - 在 Skin:Arknights 中配置 `$wgArknightsShortUrl`（例如 `/id/$1`，`$1` 代表页面 ID）后自动输出在核心 `h1` 末尾。`href` 为真实短链接，点击后由脚本完成复制并短暂附加 `.is-copied`（图标切换为绿色对勾，不弹额外通知）。
  - 图标嵌入在 `h1` 内部、紧贴标题文本且不包含可见文字（无障碍名通过 `aria-label` 提供）。这样既不会污染 `h1.textContent`，也能保证页面脚本向 `#firstHeading` 末尾追加副标题块（如 PRTS 的 `.prts-subname`）时，链条图标依然稳固留在主标题末尾。

## 页面动作簇

主标题设置为 `flex: 1`，右侧的页面动作簇（`.ak-page-tools`）靠右排布、底边与标题左侧青条底端对齐；当标题过长时，整组动作簇自动换到标题下方。相比传统 Vector 的整条下划线页签，动作簇只展示「可执行的动作」，视觉更干净。

- **顺序约定**：DOM 严格遵循 MediaWiki 原生顺序输出（`#p-associated-pages` → `#p-views` → 语言变体 → 「更多」），通过 CSS `order` 调整为更符合直觉的阅读与编辑流：**讨论 → 查看历史 → 编辑 → ★ 监视 → 更多**。
- **隐藏当前态但保留快捷键**：当前已处于的页签（如普通内容页的「页面」与「阅读」`li.selected`）通过 `.ak-sr-only` 在视觉上隐藏，而非 `display: none`，以确保 MediaWiki 原生快捷键依然有效。进入讨论页时「页面」会重新显示作为返回入口，浏览历史或差异对比页时「阅读」同样自动出现。
- **主次层级**：**编辑**（`#ca-edit` / `#ca-ve-edit`）是动作簇中唯一的主色实底按钮。当页面不可编辑、退回为「查看源代码」（`#ca-viewsource`）时，自动降级为与「讨论」「查看历史」一致的幽灵按钮。
- **监视按钮**：采用纯星形图标，已监视状态（`#ca-unwatch`）高亮为黄色。
- **「更多」下拉菜单**：以 `.ak-menu` 卡片收纳**操作**（`#p-cactions`）与**工具**（`#p-tb`）两组门户。工具箱整体从侧栏迁入此处，但完整保留 `#p-tb` ID，兼容 `mw.util.addPortletLink('p-tb', …)`；站点级的「特殊页面」与「上传文件」则归入左侧站点导航。

### 响应式与窄簇对齐

- **手机端（`≤ 639px`）**：按钮文字移入 `.ak-sr-only` 仅保留图标（`title` 与快捷键保持不变），「更多」收成 `⋯`。
- **窄簇防溢出对齐**：当动作簇里没有可见文字页签时（例如关闭了 `$wgArknightsShowPageTools`、特殊页面仅剩「变体 / 更多」，或手机端全图标形态），整簇宽度小于下拉卡片宽度。若长标题将动作簇挤至下一行靠左排布，常规右对齐的卡片会向左溢出内容区。此时「更多」卡片改为相对整簇定位并定宽 `240px`（超长文案折行）：与标题同行时右缘对齐，换行靠左时自动切换为左缘对齐。

<SkinFrame :height="520" state="more" caption="「更多」下拉卡片：集中收纳页面操作（#p-cactions）与工具箱（#p-tb）" />

```html demo bare
<header class="ak-page-header">
  <div class="ak-page-header__top">
    <ul class="ak-breadcrumb ak-m-0"><li><a href="#">首页</a></li><li><a href="#">干员一览</a></li><li aria-current="page">陈</li></ul>
    <div class="mw-indicators"><span class="ak-tag ak-tag--sm ak-tag--outline ak-tag--label">gamedata 2.7.61</span></div>
  </div>
  <div class="ak-page-header__row">
    <h1 id="firstHeading" class="ak-page-header__title">陈<a class="ak-page-heading__shortlink" href="#" title="复制本页面的短链接" aria-label="复制短链接"><svg class="ak-icon" aria-hidden="true"><use href="#i-link"/></svg></a><span class="ak-en">Ch'en · LM04</span></h1>
    <div class="ak-page-tools" id="ak-page-tools">
      <ul class="ak-page-tabs" id="p-associated-pages">
        <li class="selected" id="ca-nstab-main"><a href="#" title="查看内容页面"><svg class="ak-icon"><use href="#i-book"/></svg><span>页面</span></a></li>
        <li id="ca-talk"><a href="#" title="有关内容页面的讨论"><svg class="ak-icon"><use href="#i-talk"/></svg><span>讨论</span></a></li>
      </ul>
      <ul class="ak-page-tabs" id="p-views">
        <li class="selected" id="ca-view"><a href="#"><svg class="ak-icon"><use href="#i-book"/></svg><span>阅读</span></a></li>
        <li id="ca-history"><a href="#" title="该页面过去的修订"><svg class="ak-icon"><use href="#i-history"/></svg><span>查看历史</span></a></li>
        <li id="ca-edit"><a href="#" title="编辑本页面"><svg class="ak-icon"><use href="#i-edit"/></svg><span>编辑</span></a></li>
        <li id="ca-watch"><a href="#" title="将本页面加入监视列表"><svg class="ak-icon"><use href="#i-star"/></svg><span>监视</span></a></li>
      </ul>
      <div class="ak-dropdown ak-page-tools__more">
        <details>
          <summary class="ak-page-tools__btn" title="更多"><svg class="ak-icon"><use href="#i-more"/></svg><span>更多</span></summary>
          <div class="ak-menu ak-menu--right ak-page-tools__card">
            <nav class="ak-menu__group" id="p-cactions" aria-label="操作">
              <div class="ak-menu__label">操作</div>
              <ul>
                <li id="ca-move"><a href="#"><svg class="ak-icon"><use href="#i-move"/></svg><span>移动</span></a></li>
                <li id="ca-protect"><a href="#"><svg class="ak-icon"><use href="#i-lock"/></svg><span>保护</span></a></li>
                <li id="ca-purge"><a href="#"><svg class="ak-icon"><use href="#i-refresh"/></svg><span>刷新</span></a></li>
              </ul>
            </nav>
            <nav class="ak-menu__group" id="p-tb" aria-label="工具">
              <div class="ak-menu__label">工具</div>
              <ul>
                <li id="t-whatlinkshere"><a href="#"><svg class="ak-icon"><use href="#i-linkin"/></svg><span>链入页面</span></a></li>
                <li id="t-permalink"><a href="#"><svg class="ak-icon"><use href="#i-link"/></svg><span>固定链接</span></a></li>
                <li id="t-print"><a href="#"><svg class="ak-icon"><use href="#i-print"/></svg><span>打印版本</span></a></li>
              </ul>
            </nav>
          </div>
        </details>
      </div>
    </div>
  </div>
</header>
```

::: details 动作簇图标映射规则
MediaWiki 核心不会为 `views` 与 `associated-pages` 提供 `icon` 字段，因此由皮肤按条目 ID 映射：

- `talk` → `speechBubbles`
- `history` → `history`
- `edit` → `edit`
- `viewsource` → `wikiText`
- `view` → `eye`
- 讨论页中用于返回正文页的命名空间页签 → `arrowPrevious`

更多模板层映射细节见[页面骨架结构 · 门户与页面动作簇规则](/guide/skin-template#门户与页面动作簇规则)与[图标](/foundations/icons)。
:::

## CSS 参考

<CssClasses :files="['chrome/page-header.css']" />

<CssSelectors :files="['chrome/page-header.css']" />
