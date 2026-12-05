<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# TabberNeue 标签页

`base/tabber.css` 用于美化编辑在正文中通过 `<tabber>` 标签（TabberNeue 扩展）创建的切换面板。样式隐藏了扩展自带的滑动指示条与边缘渐变阴影，替换为与设计系统一致的外观：细底线、3px 青色选中下划线、左上角选中角标以及浅色悬停底。当页签数量较多超出宽度时，页签栏支持横向滚动且不显示多余的滚动条。

```html demo
<div class="tabber">
  <header class="tabber__header"><nav class="tabber__tabs" role="tablist"><a class="tabber__tab" role="tab" href="#tb-a" aria-selected="true">档案</a><a class="tabber__tab" role="tab" href="#tb-b">语音</a><a class="tabber__tab" role="tab" href="#tb-c">时装</a></nav></header>
  <section class="tabber__section"><article class="tabber__panel" id="tb-a" role="tabpanel"><b>默认样式</b>：细底线 + 3px 青色下划线 + 左上选中角标（游戏内选中态）。</article><article class="tabber__panel" id="tb-b" role="tabpanel">语音面板内容。</article><article class="tabber__panel" id="tb-c" role="tabpanel">时装面板内容。</article></section>
</div>
<div class="tabber ak-tabber-block">
  <header class="tabber__header"><nav class="tabber__tabs" role="tablist"><a class="tabber__tab" role="tab" href="#tb2-a" aria-selected="true">精英零</a><a class="tabber__tab" role="tab" href="#tb2-b">精英一</a><a class="tabber__tab" role="tab" href="#tb2-c">精英二</a></nav></header>
  <section class="tabber__section"><article class="tabber__panel" id="tb2-a" role="tabpanel"><b>.ak-tabber-block</b>：游戏内块状标签页，选中项黑白反转（矩形，不斜切）。</article><article class="tabber__panel" id="tb2-b" role="tabpanel">精英一内容。</article><article class="tabber__panel" id="tb2-c" role="tabpanel">精英二内容。</article></section>
</div>
```

示例中的点击切换由文档预览脚本模拟；在 MediaWiki 站内仍由 TabberNeue 扩展自身脚本驱动，皮肤只负责视觉换肤。

## 样式变体

除了默认的下划线样式外，还提供两种变体供不同版面使用：

| 类名 | 外观特点 |
|---|---|
| （默认） | 下划线式，带青色下划线与左上选中角标 |
| `ak-tabber-block` | 游戏内块状样式：页签为浅底矩形，选中项黑白反色，标题栏下方配 2px 实线 |
| `ak-tabber-boxed` | 卡片盒式：页签栏与内容面板统一包裹在 1px 细框内，整块呈卡片形态 |

::: warning 变体类名必须直接写在 `<tabber>` 标签上
变体规则的选择器为 `.tabber.ak-tabber-*`，要求变体类与 `.tabber` 位于**同一个元素**上。请在 wikitext 中写成 `<tabber class="ak-tabber-block">`，让类名直接输出到 `div.tabber` 上；在外部额外套一层 `<div class="ak-tabber-block">` 不会生效。

若站点当前安装的 TabberNeue 版本未将标签上的 `class` 属性透传到 `div.tabber`，可通过站点小工具（Gadget）为对应的 `.tabber` 节点补充该类名。
:::

```html demo
<div class="tabber ak-tabber-boxed">
  <header class="tabber__header"><nav class="tabber__tabs" role="tablist"><a class="tabber__tab" role="tab" href="#tb3-a" aria-selected="true">基础档案</a><a class="tabber__tab" role="tab" href="#tb3-b">综合体检测试</a><a class="tabber__tab" role="tab" href="#tb3-c">档案资料一</a></nav></header>
  <section class="tabber__section"><article class="tabber__panel" id="tb3-a" role="tabpanel"><b>.ak-tabber-boxed</b>：页签栏浅底、面板带框，整块读起来是一张卡。</article><article class="tabber__panel" id="tb3-b" role="tabpanel">综合体检测试内容。</article><article class="tabber__panel" id="tb3-c" role="tabpanel">档案资料一内容。</article></section>
</div>
```

如果需要在模板或交互小部件中构建自定义标签页（包括竖排标签页或 Vue 集成），请改用设计系统的[标签页 Tabs](/components/tabs)；`<tabber>` 主要用于编辑在正文中直接编写的切换内容。

## CSS

<CssSelectors :files="['base/tabber.css']" />
