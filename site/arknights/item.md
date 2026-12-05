---
title: 道具 Item
component: item
---

道具组件用来原样展示游戏内的道具图标。默认情况下，直接传入 prts.wiki 已经合成好的带框素材（`文件:道具_带框_<名>.png`，尺寸为 183×183，现网 `Template:道具图标` 输出的正是这批图片）。由于图片本身已合并了游戏稀有度圆框与道具图案，组件只负责让图片铺满容器，不再额外绘制边框。

右下角的数量数字叠加在圆框边缘，带有跟随主题切换的描边光晕（浅色主题为黑字白晕，深色主题为白字黑晕），视觉做法与现网 `.prts-item-quantity-label` 保持一致。

::: info 关于圆框形态
虽然 PRTS Design 整体坚持直角风格，但道具图标保留了圆形外框——这里的圆框属于游戏原始素材本身，而不是组件库设计的 UI 容器，详见[设计理念](/foundations/principles)。
:::

## 合成图（默认）

当玩家持有的材料数量不够时，可以加上 `insufficient` 将数量文字标红。鼠标悬停时的提示文案默认取道具的 `name`，也可以通过 `tip` 自定义内容（例如「固源岩 ×12」），或传入 `:tip="false"` 关闭悬停提示。

@demo Item/Framed

## 尺寸、状态与行内模式

- **尺寸档位**：提供 `sm`（40px）、默认 `md`（56px）和 `lg`（76px）三档。将多个道具放进 `AkItemList` 时，可以通过列表的 `size` 统一指定默认尺寸；若某个道具单独传入了 `size`，则以自身设置为准。[材料表](/arknights/materials)中的道具行就是通过这一方式默认以 `sm` 渲染的。
- **禁用态**：设置 `disabled` 会对图标做去色和压暗处理，适合表示未获得或暂不可用的道具。
- **行内模式**：加上 `inline` 后会渲染为 22px 小图标与文字的水平组合，方便直接嵌入正文段落。右侧文字默认显示为「×数量」，也可以通过默认插槽自行编写。该模式下 `href`、`tip` 和 `insufficient` 照常生效，`size` 与 `avatar` 不适用。

@demo Item/Sizes

## 裸图标模式

如果手头只有透明底的裸道具图标（常见于解包数据或搜索面板，没有预合成的带框图），可以开启 `bare` 并传入 `rarity`（取值 `1`–`6`）。样式表会自动在图标背后叠加上对应的游戏稀有度底框（1–6 分别对应白、绿、蓝、紫、金与特殊底框，即现网 `文件:道具_背景_N.png`），同时将图标缩放至 94%，与现网合成图的比例保持一致。

@demo Item/Bare

## Vue API

### AkItem

<PropsTable of="AkItem" />

### AkItemList

用于将多个道具排成一行，空间不足时自动换行，行间距 6px、列间距 8px。

<PropsTable of="AkItemList" />

## CSS 实现

在纯 HTML 或 Wiki 模板中使用时，可按以下要点组织结构：

- **基础结构与修饰类**：用 `.ak-item` 包裹道具 `<img>` 和可选的数量标签 `.ak-item__count`。通过 `.ak-item--sm` 或 `.ak-item--lg` 切换尺寸，添加 `.is-disabled` 去色，给数量标签添加 `.is-short` 表示数量不足。
- **按比例缩放**：整个图标的宽高、数量字号与角标位置都由私有 CSS 变量 `--_s` 统一驱动，自定义尺寸时只需覆盖这一个变量即可。
- **数量描边适配**：`.ak-item__count` 的描边光晕颜色取自 `--ak-bg-surface`，明暗双主题下无需额外处理。
- **裸图标与招聘合同**：使用裸图标时给容器加 `.ak-item--bare` 和 `data-rarity="1–6"`；如果底图是「招聘合同」这类预留了空方框的素材（如现网 `招聘合同_5.png`），可在 `.ak-item` 内再放入 `<img class="ak-item__avatar">`，组件会自动把干员头像定位到方框中。
- **组合与关联样式**：成排展示道具时外层包裹 `.ak-item-list`，正文行内图文使用 `.ak-item-inline`。下方的类名清单同时包含了[材料表](/arknights/materials)（`.ak-materials`）的相关样式。

<CssClasses :files="['arknights/item.css', 'arknights/materials.css']" />
