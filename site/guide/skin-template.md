# 页面骨架结构（skin.mustache）

皮肤骨架由 MediaWiki 的 `SkinMustache` 渲染。本文档说明皮肤 CSS（`packages/css/src/chrome/`）所约定的完整 DOM 结构，以及各区域与 MediaWiki 模板数据的对应关系。线上皮肤 Skin:Arknights 与本仓库的预览骨架 `preview/_src/skeleton.html` 均遵循这套结构。

各区块的视觉效果与交互行为，请查阅[皮肤骨架](/chrome/)分章。

::: warning 关于仓库内 `skin/templates/skin.mustache` 的状态
仓库中自带的 `skin/templates/skin.mustache` 是早期极简骨架，以下几处尚未同步到最新设计，**请以本页结构图和线上 Skin:Arknights 模板为准**：
- **页面头**：仍为旧版平铺页签，未改用标题行动作簇（`.ak-page-header__row` + `.ak-page-tools`）。
- **用户菜单**：仍为平铺列表，未拆分为「身份抬头 + 界面设置 + 个人工具」。
- **侧栏**：仍直接输出 `Languages` 门户，未添加 `#p-site-tools`。

线上生产皮肤 [Skin:Arknights](https://github.com/MooncellWiki/mediawiki-skins-Arknights) 已按本页规范拆分了独立的 Mustache 子模板（Header、Sidebar、PageHeader、PageTools、UserMenu、TableOfContents、Footer 等）。
:::

## DOM 结构总览

```text
<div class="ak-skip">                            跳到正文链接（键盘聚焦可见）
<header class="ak-header">
  .ak-header__inner
    a.ak-header__logo                            站点标志（{{data-logos}}）
    form.ak-header__search                       原生搜索表单（有 JS 时替换为 .ak-search-trigger）
    button.ak-header__search-toggle              窄屏搜索图标（≤639px）
    input.ak-nav-cb#ak-nav-toggle                窄屏工具菜单开关（纯 CSS，需排在菜单与按钮前）
    .ak-header__screen#ak-nav-screen             桌面端透明展开；<1120px 时作为 ⋮ 下拉卡片
      .ak-header__tools
        a.ak-header__prefs                       阅读设置入口（无 JS 跳特殊页；有 JS 开弹窗）
        {{data-portlets.data-notifications}}     Echo 通知铃铛与徽标
        .ak-dropdown.ak-header__user-menu        用户菜单（含身份抬头、界面设置、个人工具）
    label.ak-header__burger[for=ak-nav-toggle]   ⋮ / × 切换按钮（<1120px）
  .ak-local-nav                                  移动端入口（菜单与目录按钮，与页眉并排同一行）
div.ak-keyart > .ak-keyart__inner                活动头图容器（默认从顶部铺起，露出 72px）
<div class="ak-layout">
  aside.ak-sidebar                               左侧站点导航栏（MediaWiki:Sidebar 或 #MenuSidebar）
  main.ak-main#content                           主内容列（宽屏右侧预留目录导轨内边距）
    header.ak-page-header
      .ak-page-header__top                       面包屑与页面状态指示器（{{html-indicators}}）
      .ak-page-header__row                       页面标题（h1#firstHeading）+ 右侧动作簇（.ak-page-tools）
        ul.ak-page-tabs#p-associated-pages       命名空间页签（页面 / 讨论）
        ul.ak-page-tabs#p-views                  查看、编辑、历史、监视（从 actions 移入）
        .ak-page-tools__variants                 简繁/语言变体（可选）
        .ak-page-tools__more                     「⋯ 更多」菜单（包含 #p-cactions 与 #p-tb 工具箱）
    .ak-toc-dock                                 文章目录锚点（无目录时不输出）
      input.ak-toc-cb#ak-toc-toggle              目录开关（纯 CSS 联动）
      label.ak-toc-btn                           平板目录按钮（640–1400px）
      aside.ak-toc#ak-toc                        目录主体（宽屏停靠右侧，中窄屏下拉浮层）
    div.ak-body#bodyContent                      正文白纸区域
      {{{html-site-notice}}} / {{{html-user-message}}}
      .mw-body-content{{{html-body-content}}}    MediaWiki 正文内容
      ul.ak-body-foot#footer-info                最后编辑时间与版权信息
    {{{html-categories}}}                        页面底部分类栏（#catlinks）
<footer class="ak-footer">
  .ak-footer__inner                              品牌说明 + 站内链接列（#footer-places）
  .ak-footer__bottom                             版权文字 + 徽章图标（#footer-icons）
button.ak-fab                                    回到顶部悬浮按钮（≥1120px）
```

## 门户与页面动作簇规则

- **门户渲染方式**：使用 `Skin::getPortletsTemplateData()` 提供的 `html-items`（仅包含 `<li>`），外层 `<ul>` 和设计系统类名由 Mustache 模板自行包裹。
- **页眉不重复放主导航**：`MediaWiki:Sidebar` 的第一个门户（`data-portlets-first`）只在左侧栏渲染一次，避免与页眉重复并引发激活态冲突。
- **当前页签隐藏但保留快捷键**：在动作簇中，当前已处于的页签（如普通正文页的「阅读」、页面页的「页面」）通过 `.ak-sr-only` 仅对屏幕阅读器可见，而非 `display: none`，从而保留 MediaWiki 快捷键。在历史对比（diff）或旧版本页面上，需通过 `.action-view:has(.diff, .mw-revision) #ca-view` 重新显示「阅读」按钮。
- **动作图标映射**：MediaWiki 核心不会为 `views` 和 `associated-pages` 提供图标名，需在皮肤层按 ID 映射（如讨论 → `speechBubbles`、历史 → `history`、编辑 → `edit`、查看源码 → `wikiText`、阅读 → `eye`；在讨论页中返回正文页使用 `arrowPrevious`）。
- **工具箱拆出侧栏**：工具箱（`p-tb`）从侧栏移入页面头部的「⋯ 更多」菜单（保留 `#p-tb` ID，兼容 `mw.util.addPortletLink`）。其中属于站点级别的「特殊页面」和「上传文件」留在侧栏的站点工具区（`#p-site-tools`）。

## 页脚数据的特殊写法

MediaWiki 核心处理页脚数据（`data-footer.*`）时**不会保留 `html-items`**，而是输出 `array-items` 数组（每项含 `id` 与 `html`）。因此页脚三处列表必须逐项遍历：

```html
{{#array-items}}<li id="{{id}}">{{{html}}}</li>{{/array-items}}
```

如果误写为 <code v-pre>{{{html-items}}}</code>，渲染结果会为空白。徽章图标的适配细节见[页脚 · 徽章](/chrome/footer#徽章)。

## 兼容现网 `#MenuSidebar` 侧栏

prts.wiki 现网的侧栏并非标准的 `MediaWiki:Sidebar`，而是通过 wikitext 生成的 `div#MenuSidebar`，再由脚本移入 `#mw-panel`。新皮肤无需修改现网 wikitext 即可平滑兼容：

| 层次 | 兼容处理 |
|---|---|
| 模板 ID | 侧栏保留 `#mw-panel`，工具箱 `#p-tb > ul` 虽移到「更多」菜单但仍在文档中，兼容旧脚本查找 |
| 样式适配 | `chrome/sidebar.css` 将 `.ak-sidebar p` 渲染为分组标题、`li > b` 渲染为分组行、`li > ul` 渲染为嵌套菜单，并高亮 `a.selflink` |
| 交互增强 | `sidebar-tree.js` 自动把任意深度的 `li > ul` 增强为桌面飞出菜单或移动端折叠树（并监听延迟注入） |

::: tip 推荐的清理与升级方向
1. 新皮肤上线后，建议从 `MediaWiki:MenuSidebar` 中移除末尾的「Languages」（已整合进页眉用户菜单）和「工具」（已整合进页面头「更多」菜单）。
2. 线上 Skin:Arknights 已支持通过 `SidebarBeforeOutput` 钩子在服务端直接解析 `MediaWiki:MenuSidebar`，彻底省去客户端搬运脚本。
:::
