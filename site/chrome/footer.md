<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 页脚

页脚与页眉同属皮肤的深色「框架」区域，在明暗双主题下都保持深色，统一读取 `--ak-chrome-*` 变量（不使用 `--ak-bg-inverse`，因为该变量在深色主题下会反转为浅色）。页脚顶边配有一条 `4px` 的活动主色斜纹，右下角点缀一枚极淡的 PRTS 水印。

<SkinFrame :height="560" state="bottom" highlight=".ak-footer" />

## 区块结构与响应式

- **桌面与平板（`≥ 640px`）**：主体为「品牌简介 + 三列链接（浏览 / 参与 / 关于）」，底部栏左侧展示版权与版本信息，右侧排列徽章图标。底栏右侧已为「回到顶部」按钮 `.ak-fab` 预留内边距，滚到页底时不会遮挡徽章。
- **手机端（`≤ 639px`）**：品牌简介独占一行，链接列转为两两并排，底部栏转为上下竖排。

```html demo bare
<footer class="ak-footer">
  <div class="ak-footer__inner">
    <div class="ak-footer__brand"><span class="ak-header__wordmark">PRTS<small>ARKNIGHTS WIKI</small></span><p>玩家自建的明日方舟中文维基。本站与上海鹰角网络科技有限公司无隶属关系。游戏内素材版权归鹰角网络所有。</p></div>
    <div class="ak-footer__col"><h4>浏览</h4><ul><li><a href="#">干员</a></li><li><a href="#">敌人</a></li><li><a href="#">关卡</a></li><li><a href="#">道具</a></li></ul></div>
    <div class="ak-footer__col"><h4>参与</h4><ul><li><a href="#">编辑指南</a></li><li><a href="#">模板文档</a></li><li><a href="#">最近更改</a></li><li><a href="#">社区门户</a></li></ul></div>
    <div class="ak-footer__col"><h4>关于</h4><ul><li><a href="#">关于 PRTS</a></li><li><a href="#">免责声明</a></li><li><a href="#">隐私政策</a></li><li><a href="#">API</a></li></ul></div>
  </div>
  <div class="ak-footer__bottom">
    <div class="ak-footer__bottom-text"><span>© 2019–2026 PRTS.wiki · 文本 CC BY-NC-SA 4.0</span><span class="ak-en">Skin Arknights · MediaWiki 1.43</span></div>
    <ul class="ak-footer__icons noprint" id="footer-icons">
      <li id="footer-sponsorsico"><a href="https://project.mooncell.wiki" class="cdx-button cdx-button--fake-button cdx-button--size-large cdx-button--fake-button--enabled" target="_blank" rel="noopener"><img src="assets/badge/mooncell.png" alt="a Mooncell project" height="31" width="88" loading="lazy"></a><a href="https://www.horain.net/" class="cdx-button cdx-button--fake-button cdx-button--size-large cdx-button--fake-button--enabled" target="_blank" rel="noopener"><img src="assets/badge/horain.png" alt="horain" style="margin-left: 5px" width="88" height="31" loading="lazy"></a></li>
      <li id="footer-poweredbyico"><a href="https://www.mediawiki.org/" class="cdx-button cdx-button--fake-button cdx-button--size-large cdx-button--fake-button--enabled" target="_blank" rel="noopener"><img src="assets/badge/mono/mediawiki.svg" alt="Powered by MediaWiki" width="88" height="31" loading="lazy"></a></li>
      <li id="footer-poweredbysmwico"><a href="https://www.semantic-mediawiki.org/wiki/Semantic_MediaWiki" class="cdx-button cdx-button--fake-button cdx-button--size-large cdx-button--fake-button--enabled" target="_blank" rel="noopener"><img src="assets/badge/mono/smw.svg" alt="Powered by Semantic MediaWiki" class="smw-footer" width="88" height="31" loading="lazy"></a></li>
      <li id="footer-copyrightico"><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" class="cdx-button cdx-button--fake-button cdx-button--size-large cdx-button--fake-button--enabled" target="_blank" rel="noopener"><img src="assets/badge/mono/cc-by-nc-sa.svg" alt="知识共享署名-非商业性使用-相同方式共享" width="88" height="31" loading="lazy"></a></li>
    </ul>
  </div>
  <span class="ak-watermark">PRTS</span>
</footer>
```

## 行内链接排版

页脚内链接的字号跟随所在区块：链接列采用 `--ak-fs-sm`（14px）；品牌简介段落与底栏文字属于 `--ak-fs-xs`（12px）的常规行文，其中的行内链接直接继承字号、不再二次叠加透明度（容器本身已降至 `0.6`），通过下划线与普通文字区分。

线上皮肤中这两段文字支持解析 wikitext（`MediaWiki:Arknights-footer-desc` 与 `MediaWiki:Arknights-footer-tagline`），站务可以直接在系统消息里编写链接。

```html demo bare
<footer class="ak-footer">
  <div class="ak-footer__inner">
    <div class="ak-footer__brand"><span class="ak-header__wordmark">PRTS<small>ARKNIGHTS WIKI</small></span><p>玩家自建的明日方舟中文维基，<a href="#">a Mooncell project</a>。</p></div>
  </div>
  <div class="ak-footer__bottom">
    <div class="ak-footer__bottom-text"><span>© 2019–2026 PRTS.wiki · 文本 <a href="#">CC BY-NC-SA 4.0</a></span><span class="ak-en">Skin Arknights · MediaWiki 1.43</span></div>
  </div>
</footer>
```

## 徽章

皮肤原样保留 MediaWiki `$wgFooterIcons` 的 DOM 结构（`ul#footer-icons > li#footer-*ico > a.cdx-button.cdx-button--fake-button > img`，单个 `<li>` 可容纳多枚徽章），显示顺序严格遵循 `$wgFooterIcons` 的键序。

- **原样清晰显示**：徽章固定为 `26px` 高，不垫底板、不做灰度处理、不降低透明度、无额外悬停特效，仅保留键盘焦点描边。样式表自动清零 Codex 假按钮（`.cdx-button`）的圆角、最小高度与内边距，并以 `!important` 覆盖站点配置中可能遗留的内联 `margin-left`。
- **推荐替换为白描单色版**：MediaWiki 1.43 自带的 `poweredby_mediawiki.svg` 为透明底黑字，直接放在黑色页脚上几乎看不清。建议将通用徽章（MediaWiki、Semantic MediaWiki、CC BY-NC-SA）替换为白色单色透明版，站点自有徽章（如 Mooncell、HoRain）继续使用原图。
- **保留原彩色时的浅色底板**：若部分通用徽章仍需使用原彩色或透明底黑字，可为 `#footer-icons` 添加 `.ak-footer__icons--plate`，恢复 `31px` 高的固定浅色底板（`#f5f5f5`，不随暗色主题翻转）。

### 站点 `$wgFooterIcons` 配置示例

更换白描徽章属于站点配置，无需修改皮肤样式，直接在 `LocalSettings.php` 中指定 `src` 即可（prts.wiki 现网共有 5 枚 88×31 徽章，分属 `sponsors`、`poweredby`、`poweredbysmw` 与 `copyright`）：

```php
$wgFooterIcons = [
  'sponsors'  => [ 'mooncell' => [ 'src' => '//static.prts.wiki/…/mooncell.png', 'url' => 'https://project.mooncell.wiki', 'alt' => 'a Mooncell project' ],
                   'horain'   => [ 'src' => '//static.prts.wiki/…/horain.png',   'url' => 'https://www.horain.net/',        'alt' => 'HoRain' ] ],
  'poweredby' => [ 'mediawiki' => [ 'src' => '/skins/Arknights/resources/badge/mediawiki.svg', 'url' => 'https://www.mediawiki.org/', 'alt' => 'Powered by MediaWiki' ] ],
  // SMW 会自动追加 poweredbysmw；替换其图标请使用 $smwgFooterIcon 或 SkinTemplateNavigation::Universal 钩子
  'copyright' => [ 'copyright' => [ 'src' => '/skins/Arknights/resources/badge/cc-by-nc-sa.svg', 'url' => 'https://creativecommons.org/licenses/by-nc-sa/4.0/', 'alt' => 'CC BY-NC-SA 4.0' ] ],
];
```

::: tip 白描素材位置与配置注意点
线上皮肤 Skin:Arknights 已内置 `resources/badge/` 目录（含 MediaWiki、SMW、CC BY-NC-SA 三枚白描矢量图），本仓库的对应素材位于 `preview/assets/badge/mono/`。

在 `LocalSettings.php` 中重写 `$wgFooterIcons` 时请注意三点（完整说明见 Skin:Arknights 仓库 README）：
- 必须整份赋值，以免残留默认条目；
- `poweredbysmw` 需在 Semantic MediaWiki 注册前占位；
- `copyright` 指定 `src` 后，核心将不再读取 `$wgRightsIcon`。
:::

::: warning Mustache 模板中的 `data-footer` 写法
MediaWiki 核心会自动剥离 `data-footer.*` 的 `html-items`，仅保留 `array-items` 数组（每项含 `id` 与 `html`）。因此页脚模板必须写成 <code v-pre>{{#array-items}}&lt;li id="{{id}}"&gt;{{{html}}}&lt;/li&gt;{{/array-items}}</code>，如果写成 <code v-pre>{{{html-items}}}</code> 将渲染为空白（见[页面骨架结构](/guide/skin-template)）。
:::

## CSS 参考

<CssClasses :files="['chrome/footer.css']" />

<CssSelectors :files="['chrome/footer.css']" />
