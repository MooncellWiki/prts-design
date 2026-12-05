<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 图片与图库

`base/media.css` 负责美化 wikitext 中 `[[文件:x.png|thumb]]` 缩略图、`<gallery>` 图库以及嵌入图片。样式设计以图片内容为主角，外框只做克制托底——浅色背景搭配 1px 直角细框，图片与图注之间用一道更浅的细线隔开。

## 缩略图

样式同时兼容 MediaWiki 1.40+ 的新版媒体结构 `figure[typeof="mw:File/Thumb"] > a > img + figcaption` 以及旧版结构 `.thumb` / `.thumbinner` / `.thumbcaption`：

- 使用 `|right`、`|left`、`|center` 对齐参数时，对应 `.mw-halign-*` 类会生效；左右浮动时，靠近正文的一侧自动保留 20px 间距。
- 隐藏缩略图右下角默认的放大镜图标 `.magnify`，保持画面简洁。
- 在手机端（`≤ 639px`），浮动会自动取消，缩略图改为独占一行居中显示。详见[皮肤骨架 · 响应式](/chrome/responsive)。

## 图库

`<gallery>` 改为弹性布局（Flexbox），卡片之间保持 12px 间距，不再受限于 MediaWiki 默认写死的内联格宽。每张图库卡片采用浅底细框，下方配 12px 灰色图注；使用 `mode="packed"` 时，各卡片会按图片自身宽高比自然排列。

```html demo
<figure typeof="mw:File/Thumb" class="mw-halign-right" style="width:160px"><a href="#"><img src="assets/avatar/char_003_kalts_2.png" width="150" alt=""></a><figcaption>凯尔希 · 干员头像（示例图注）</figcaption></figure>
<p>浮动缩略图为白/深底 + 1px 边框，图注以细分隔线与图片隔开。图库使用弹性布局，卡片间距 12px，不再使用 MW 默认的固定宽度。</p>
<ul class="gallery mw-gallery-traditional">
  <li class="gallerybox"><div><div class="thumb"><div><img src="assets/skill/chen_1.png" width="72" alt=""></div></div><div class="gallerytext"><p>鞘击</p></div></div></li>
  <li class="gallerybox"><div><div class="thumb"><div><img src="assets/skill/chen_2.png" width="72" alt=""></div></div><div class="gallerytext"><p>赤霄·拔刀</p></div></div></li>
  <li class="gallerybox"><div><div class="thumb"><div><img src="assets/skill/chen_3.png" width="72" alt=""></div></div><div class="gallerytext"><p>赤霄·绝影</p></div></div></li>
</ul>
<div style="clear:both"></div>
```

## 图片自适应与辅助类

- **自适应防撑破**：`.mw-file-element` 设置了 `max-width: 100%; height: auto`，确保正文与图库中通过 `[[文件:]]` 插入的大图不会撑破栏宽。该规则**不会**作用到小工具或模板直接输出的原始 `<img>` 标签，避免误伤依赖 HTML `height="..."` 属性定高的界面图标。文件描述页的大图则继续由核心 `filepage` 模块的 `#file img` 负责。
- **像素图防模糊**：给放大展示的小尺寸游戏图标加上 `img.ak-pixel`，启用 `image-rendering: pixelated`，保持边缘锐利不发虚。
- **白色线稿反色**：职业、精英化、势力等游戏白色线稿图标请添加 `.ak-glyph`，在浅色主题下会自动反色以保证可见度。详见[方舟装饰元素 · 白色线稿图标](/foundations/decoration#白色线稿图标)。

::: warning 表格中的 `[[文件:]]` 图标可能被挤窄
在自动布局表格中，如果同行的其他列设置了较大定宽或包含很长的文本，仅放置 `[[文件:]]` 图标的列（例如语音播放按钮列）可能会因 `max-width: 100%` 而被压缩到几像素宽。

**给模板与表格作者的解决办法（二选一）：**

1. **行内定宽包裹（推荐）**：用定宽的 `inline-block` 包住图标，例如 `<span style="display:inline-block;width:50px">[[文件:…|50px]]</span>`。无需编写 TemplateStyles，且在 Minerva 移动端皮肤下同样有效。
2. **TemplateStyles 解除限制**：给图标外层加专用类名，并在样式表中写 `.prts-item-icon .mw-file-element { max-width: none; }`（注意此写法权重低于 Minerva 自带规则，仅对当前皮肤生效）。
:::

::: details 实现细节：为什么 `.mw-file-element` 会导致表格图标列被压缩？
- 浏览器在计算自动布局表格的列宽时，带有百分比 `max-width` 的图片会被视为「最小宽度为 0」。
- 当同行的兄弟列写了 `width: 100%`、定宽像素值或长段文字时，浏览器会优先满足兄弟列，留给图标列的宽度会被大幅挤压。例如在 `模板:剧情简介` 中，相邻两列分别定宽 120px 和 620px，正文栏宽度小于约 964px 时，播放按钮列会被挤到仅剩 2px。
- 单纯给图标列 `<td>` 设置 `width: 52px` 无法解决问题：当整行定宽总和超出表格宽度时，浏览器会按比例压缩所有定宽列（在 640px 宽下仍可能缩成 26px）。
- 这条规则也没有改用 `max-width: max(100%, 4rem)`：在 Blink 引擎中，虽然图片本身能保住尺寸，但表格算列宽时仍按最小宽度 0 计算，导致图片溢出单元格遮挡相邻列。因此最稳妥的做法仍是在模板层给图标提供定宽包裹或解除 `max-width`。
:::

## CSS

<CssSelectors :files="['base/media.css']" />
