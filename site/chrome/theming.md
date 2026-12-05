<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 头图与活动主题

在大型版本活动期间，prts.wiki 通常会更换活动头图、顶栏角饰、站标与主题强调色（现网 `ext.gadget.seventhStyle` 即通过覆写页面选择器实现）。新皮肤将这些可换肤的位置统一抽象为一组**活动主题接口变量**（`chrome.*`）。

制作活动皮肤时，小工具或 `MediaWiki:Common.css` 只需在 `:root` 上覆写变量值，**无需编写任何业务选择器**。下线活动主题时直接停用小工具即可恢复默认，也不必刷新页面缓存。

下方预览加载了内置示例 `packages/css/src/chrome/demo-theme.css`：使用罗德岛主界面昼夜背景作为头图（自动跟随明暗主题切换，并将页眉玻璃透明度调至 `.8`），搭配警示黄主色、自定义站标与画布点阵。你可以切换文档站外观对比昼夜效果，或关闭预览栏中的主题开关查看默认形态。

<SkinFrame :height="760" state="demo" />

## 活动主题接口变量

各变量的完整默认值清单见[色彩 · 活动主题接口](/foundations/color#活动主题接口-页眉、头图与画布)。

| 接口变量 | 默认值 | 作用与配置要点 |
|---|---|---|
| `--ak-theme-accent` / `-fg` / `-subtle` | `#18D1FF` / `#000` / `rgba(24,209,255,.14)` | **活动主色**：用于页眉标语与悬停、搜索图标块、外观开关选中项、侧栏与目录分组条、页脚斜纹、窄屏工具卡片顶条。更换主色时请同步提供 14% 透明度的 `-subtle` 淡底，以兼容不支持 `color-mix()` 的旧浏览器。 |
| `--ak-chrome-bg` / `-bg-solid` | `rgba(8,9,10,.9)` / `#0E0F10` | **页眉背景**：半透明黑玻璃与不透明实底（用于窄屏工具卡片等）。想让头图多透出一些可将透明度调至 `.78–.85`，但不要低于 `.72`，以确保白色前景字在浅色画面上仍满足 7:1 对比度。 |
| `--ak-chrome-backdrop` | `none` | **页眉毛玻璃**：默认关闭以保证滚动帧率。仅当调淡页眉玻璃且确实需要毛玻璃效果时，再配置 `saturate(1.4) blur(10px)` 等滤镜。 |
| `--ak-chrome-fg` / `-fg-2` / `-fg-muted` | `#F2F2F2` … | **页眉三级前景色**：文字与图标的主、次、弱三档亮度。 |
| `--ak-chrome-line` / `-line-strong` · `-hover` · `-field` | 白 `.14` / `.32` / `.08` / `.16` | **页眉边框与浅底**：分隔线、悬停浅底与搜索触发器底色。`-field` 仅用于搜索触发器与无 JS 回退输入框，避免其他页眉控件变亮。 |
| `--ak-chrome-image` / `-position` / `-size` / `-repeat` | `none` / `right top` / `auto 100%` / `no-repeat` | **顶栏角饰与底纹**：支持多图写法，如 `url(left.png), url(right.png)`。绘制在黑玻璃之上且不会被压暗，仅适合深色、低对比度的角饰或纹样；插画与照片请使用 `--ak-keyart-image`。 |
| `--ak-chrome-texture` | `.55` | **页眉右侧半调网点强度**（`0–1`）：配置了顶栏角饰时可设为 `0` 关闭。 |
| `--ak-keyart-image` / `-h` / `-position` / `-size` / `-bg` / `-fade` | `none` / `0` / `center 30%` / `cover` / `transparent` / `96px` | **活动头图（`.ak-keyart`）**：从页面最顶端铺起、垫在页眉与版面背后的通栏插画。`-h` 为页眉下方这段画面的高度，`-position` 与 `-size` 按「页眉 + `-h`」整块区域计算，底部按 `-fade` 渐隐融入画布；手机端（`≤ 639px`）总高上限为 `40vw`。 |
| `--ak-keyart-reveal` / `-veil` / `-veil-filter` | `72px` / `60%` / `blur(8px)` | **头图露出与遮纱**：`-reveal` 是留在版面之上不被遮挡的高度（无头图时不占位，设为 `0` 完全贴顶，设为等于 `-h` 则呈独立横幅带）。被版面压住的区域先经 `-veil-filter` 模糊（设 `none` 关闭，鲜艳画面可叠加 `saturate(.6)`），再蒙上一层画布色遮纱，起点浓度为 `-veil`（建议不低于 `50%`）并向下渐浓至 `100%`。 |
| `--ak-canvas-image` / `-position` / `-size` / `-repeat` / `-attachment` | `none` … | **画布底纹**：叠加在 `body.skin-arknights` 的 `--ak-bg-canvas` 之上。由于侧栏与目录透明无底色，底纹宜保持低对比度。 |
| `--ak-logo-image` | （未设置） | **自定义站标**：设置后通过 `content` 替换 `.ak-header__logo img`。在 Chromium 与 WebKit 内核生效；如需兼容 Firefox，请改配服务端 `$wgLogos`。 |

::: warning 变量中的 url() 必须使用绝对路径
CSS 自定义属性中的相对 `url()` 在不同浏览器中的解析基准不一致：Chromium 按使用处的样式表路径解析，Firefox 与 WebKit 按声明处的路径解析。因此活动主题变量中的图片地址务必写成绝对路径，例如 `//media.prts.wiki/…`。内置示例 `demo-theme.css` 因与使用处同在 `packages/css/src/chrome/` 下才使用了相对路径。
:::

## 快速配置示例

编写一份完整的活动主题小工具只需覆盖所需变量：

```css
/* MediaWiki:Gadget-eventStyle.css（或写入 MediaWiki:Common.css） */
:root {
  --ak-theme-accent: #72a330;  --ak-theme-accent-subtle: rgba(114, 163, 48, .14);   /* 淡底 = 主色的 14% */
  --ak-keyart-image: url(//media.prts.wiki/…/kv.jpg);  --ak-keyart-h: 280px;   /* 头图从页面顶端铺起，默认留出 72px 露出区 */
  --ak-chrome-bg:    rgba(8, 9, 10, .8);                                     /* 可选：略微调淡黑玻璃，让头图多透出一些 */
  --ak-chrome-image: url(//media.prts.wiki/…/headleft.png);  --ak-chrome-image-position: left top;   /* 可选：仅放深色低对比角饰 */
  --ak-logo-image:   url(//media.prts.wiki/…/logo.png);                          /* Chromium / WebKit 生效；Firefox 请改 $wgLogos */
  --ak-canvas-image: url(//media.prts.wiki/…/bkg.png);  --ak-canvas-size: 100% auto;  --ak-canvas-repeat: no-repeat;
}
html.skin-theme-clientpref-night { --ak-keyart-image: url(//media.prts.wiki/…/kv-night.jpg); }   /* 深色模式切换夜景（可选） */
```

配置时的几条建议：

- **头图素材免预处理**：不需要手动压暗或洗白原图。页眉区域由黑玻璃保证对比度，正文覆盖区域由模糊与画布色遮纱自动适配明暗主题。
- **合理控制露出高度**：默认 `--ak-keyart-reveal: 72px` 在页眉下方留出一小条透气区，让画面焦点不被版面首行直接遮挡，同时不会把正文推得过低。露出段也会自动从首屏侧栏导轨的限高中扣除，保证首屏可直接滚动侧栏到底（见[侧栏导航](/chrome/sidebar)）。
- **按需区分昼夜素材**：页眉本身在两套主题下都是黑色，角饰与站标只需准备一套；头图和画布底纹若要分昼夜展示，可配合 `html.skin-theme-clientpref-day`、`html.skin-theme-clientpref-night` 以及跟随系统的 `@media (prefers-color-scheme: dark)` 分别指定（见[色彩 · 主题切换机制](/foundations/color#主题切换机制)）。
- **正文链接色保持独立**：只修改 `--ak-theme-accent` 时仅改变「骨架框架」的颜色，正文链接与选中态继续使用 `--ak-accent`，防止鲜艳的活动主题色影响长文阅读对比度。若确需联动正文链接色，请为明暗两套主题分别覆写 `--ak-accent` 与 `--ak-link-visited`。

## 头图渲染与内容叠加

`.ak-keyart` 始终输出在页面中，未设头图时 `--ak-keyart-h` 为 `0`、不占据任何空间。它定位为**垫在版面背后的背景层**而非把正文往下推的传统横幅：

- 盒子向上偏移一个页眉高度并用等量 `padding-top` 补偿，使插画从页面最顶端连续铺开，与高层的半透明黑玻璃页眉融为一体，避免出现「顶栏一张、头图一张」的割裂感。
- 盒子通过负下外边距归还自身高度，只留下 `--ak-keyart-reveal` 这段露出高度，其余部分自然垫在侧栏、页面标题与目录背后。
- 底部按 `min(--ak-keyart-fade, --ak-keyart-h)` 渐隐进画布色，确保高度为 `0` 时不会在页眉背后出现多余渐隐。
- **叠加活动文案或倒计时**：小工具可将自定义内容插入 `.ak-keyart__inner`（与页眉三列同宽、位于页眉正下方，高度等于 `--ak-keyart-reveal`，放内容时建议适当调高该变量）。默认 `.ak-keyart` 带有 `aria-hidden="true"`，若插入了可读文本请一并移除该属性。

::: details 可读性保障：为什么模糊静态副本并蒙纱，而不是使用 backdrop-filter？
被版面压住的头图下半部分采用「先模糊、再蒙纱」的两层处理，而不是依赖 `backdrop-filter`：

1. **先糊再蒙纱，消除锐边干扰**：如果只盖一层 60% 浓度的浅色遮纱，插画里的钢梁、斜纹等锐利线条在浅色模式下仍会清楚透出，像隔着磨砂膜看照片。通过 `::before` 继承同一张背景并施加 `filter: var(--ak-keyart-veil-filter)` 先模糊掉细节，再由 `::after` 覆盖画布色遮纱，视觉上更自然、文字对比度更稳妥。
2. **斜率连续，避免马赫带**：模糊与遮纱均从露出区下半段缓入，再匀速过渡到 100% 画布色，保证接缝处过渡斜率连续，不会在画面上留下一条突兀的水平分界线。当头图设为传统横幅带（无垫底区域）时，模糊与遮纱自动关闭，仅保留底部渐隐。
3. **一次性光栅化，零滚动卡顿**：头图本身是静止的，给静态副本施加 `filter` 只需在首次渲染时光栅化一次即可缓存图块；而 `backdrop-filter` 每帧滚动都需实时重算。实测首页顶部滚动时 GPU 开销从 `27 ms/s` 降至 `9 ms/s`（与不模糊持平），画面逐像素均差仅 `0.2/255`。
4. **广泛浏览器兼容**：遮纱通过画布实色配合 `mask-image` 与 `transparent` 渐变实现，不依赖较新的 `color-mix()`，从 Chrome 78 / Firefox 70 / Safari 13.1 起即可正常显示。层叠顺序依靠 `.ak-keyart`、`.ak-sidebar`（sticky）与 `.ak-main`（relative）的自然 DOM 顺序实现，无需额外设置 `z-index`。
:::

## CSS 参考

<CssSelectors :files="['chrome/keyart.css', 'chrome/demo-theme.css']" />
