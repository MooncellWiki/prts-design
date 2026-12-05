---
title: 标签页 Tabs
component: tabs
---

标签页用于在页面同一位置切换多组平级内容。编辑在百科正文中编写的 `<tabber>`（TabberNeue 扩展）由皮肤单独定制外观（详见 [MediaWiki 内容样式 · TabberNeue](/content/tabber)）；本组件用于模板与小工具界面。

## 变体

组件提供三种视觉形态：**下划线式**（默认，选中项带青色下划线与左上角标）、**胶囊底式**和**游戏内块状**（选中项黑白反转）。

在 `AkTabs` 内放入若干 `AkTabPane` 即可成对定义页签与面板（`name` 对应 `v-model` 的值，`tab` 为页签文字）。如果只需要一排页签用作筛选切换、而内容区域位于页面别处，可改用 `AkTab`。

@demo Tabs/Variants

## 竖排与渲染策略

传入 `placement="left"` 可切换为左侧竖排页签、右侧展示面板的布局（如干员档案），键盘导航会自动切换为上下方向键。如果页签需要第二行辅助小字（例如解锁条件），可使用 `AkTabPane` 的 `#tab` 插槽并将小字放入 `<small>`。

通过 `display-directive` 可以控制非当前面板的渲染方式：

- `"if"`（默认）：只渲染当前激活的面板。
- `"show"`：一次性渲染全部面板，并用 `hidden` 隐藏非当前页。
- `"show:lazy"`：首次切换到该页签时才渲染，之后保持存活，适合档案、语音这类需要反复切换的长内容。

@demo Tabs/Vertical

## 键盘操作

| 键 | 行为 |
|---|---|
| `←` / `→`（竖排为 `↑` / `↓`） | 移动到上一个或下一个页签并立即选中 |
| `Home` / `End` | 跳到第一个或最后一个页签 |
| `Tab` | 从页签栏进入当前激活的面板内容 |

只有当前选中的页签位于 Tab 焦点顺序中（roving tabindex），符合 [WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) 的自动激活模式。

## Vue API

### AkTabs

<PropsTable of="AkTabs" />

### AkTabPane

<PropsTable of="AkTabPane" />

### AkTab

<PropsTable of="AkTab" />

## CSS 实现

纯 HTML 中使用 `.ak-tabs` 包裹一组 `.ak-tab`，对应内容区使用 `.ak-tabpanel`（非当前面板添加 `hidden`）。变体类可按需叠加 `.ak-tabs--pill`、`.ak-tabs--block` 或 `.ak-tabs--vertical`：

```html
<div class="ak-tabs" role="tablist">
  <button type="button" class="ak-tab is-active" role="tab" aria-selected="true">档案</button>
  <button type="button" class="ak-tab" role="tab" aria-selected="false">语音</button>
</div>
<div class="ak-tabpanel" role="tabpanel">档案内容</div>
<div class="ak-tabpanel" role="tabpanel" hidden>语音内容</div>
```

纯 CSS 仅负责视觉样式；页签切换逻辑由皮肤脚本（通过 `data-tabs` 分组）或 Vue 组件提供。

<CssClasses :files="['components/tabs.css']" />
