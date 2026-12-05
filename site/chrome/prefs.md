<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
import SkinFrame from "../.vitepress/theme/components/SkinFrame.vue";
</script>

# 阅读设置

prts.wiki 统一为 Arknights 单皮肤并撤回独立 `m.` 移动域名后，皮肤将旧版移动端（Minerva + MobileFrontend）中读者高频使用的**章节折叠**与**字号调节**，连同**明暗外观切换**整合为页眉「阅读设置」面板（类似 Vector 2022 的「外观」菜单），同时保留 `Special:ReadingPreferences` 独立页面作为无 JS 回退与直链入口。

这样读者无需离开当前词条、也不会丢失阅读滚动位置，即可实时调整界面与正文排版。你可以前往[干员页样例](https://mooncellwiki.github.io/prts-design/preview/operator.html)点击页眉眼镜图标试用，或查看[阅读设置页样例](https://mooncellwiki.github.io/prts-design/preview/prefs.html)。

<SkinFrame :height="420" state="prefs" caption="≥ 640px：点击页眉眼镜图标拉下非模态面板，贴页眉右下沿对齐" />

<SkinFrame :width="390" :height="640" state="prefs" caption="≤ 639px 手机端：以居中模态弹层展示，仍保持深色页眉配色" />

## 设置项说明

| 设置项 | 可选值与内部标识 | 默认值与生效范围 |
|---|---|---|
| **外观** | 跟随系统（`os`）/ 亮（`day`）/ 暗（`night`） | 沿用 MediaWiki 1.43 核心 `skin-theme` 偏好，默认 `os`（站点可通过宿主属性修改默认值）。`chrome/theme-toggle.css` 独立三格开关仍予保留供其他页面复用。 |
| **章节折叠** | 开启（`on`）/ 关闭（`off`） | 未配置时内部默认为 `auto`：仅在手机端（`≤ 639px`）自动开启，平板与桌面端不显示折叠开关。面板不设第三格「自动」，而是按当前视口点亮「开启」或「关闭」，手动点击后才锁定为 `on` 或 `off`。 |
| **章节默认** | 展开（`expand`）/ 收起（`collapse`） | 默认**展开**。开启章节折叠后决定打开新页面时各章节的初始状态（「手机端 + 收起」对应原 Minerva 行为）。改动选项或视口跨过 `639px` 时即时生效，详见[目录、折叠与引用 · 章节折叠](/content/toc#章节折叠)。 |
| **字号** | 极小（`xsmall`, 12px）/ 小（`small`, 14px）/ 中（`regular`, 16px）/ 大（`large`, 20px） | 默认为**中（16px）**。调整 `.mw-body-content` 作用域内的字号变量（`base/typography.css`），正文、标题与模板整体换档（极小档的小字变量保底 `11px`），页眉、侧栏、目录与页面主标题不受影响。选项文字自身按对应字号展示以便预览。 |
| **表格字号** | 跟随正文（`auto`）/ 极小（`xsmall`, 12px） | 默认**跟随正文**。通过 `base/tables.css` 单独控制 wikitext 表格、Cargo / 数据表、`.ak-table` 与信息框字号（紧凑表 `.ak-dense` 不变），照顾手机端「正文标准、表格紧凑」的阅读需求。 |

::: details 四档字号与 prts 现网习惯的对应关系
- **大（20px）**：对齐原手机版 Minerva（MobileFrontend `mf-font-size` 的 `large` 档）；
- **中（16px）**：当前新皮肤标准正文大小（取代 MobileFrontend 的 18px 档）；
- **小（14px）**：对齐原桌面端 Vector 正文字号；
- **极小（12px）**：对齐现网 `MediaWiki:Mobile.css` 在手机端给 `.wikitable` / `.infobox` 设置的 `x-small` 实际渲染尺寸（受中文 Chrome 最小字号限制托底至 `12px`，现网手机版正文 `small` 为 `13px`）。
:::

## 入口、面板形态与无 JS 回退

- **入口按钮**：位于页眉通知铃铛左侧，采用 `36px` 眼镜图标 `a.ak-header__prefs`（`i-glasses`，对应「阅读与外观」，避免与用户菜单中齿轮图标的「参数设置」混淆）。在 `< 1120px` 下随工具区收入 `⋮` 卡片第一行，点开面板时自动收起 `⋮` 卡片。
- **一份 DOM，两种弹出形态**：面板 `<dialog class="ak-menu ak-menu--right ak-prefs-panel">` 属于页眉下拉浮层，深浅主题下均保持深色页眉配色（详见[页眉 · 下拉浮层规范](/chrome/header#下拉浮层规范)）。面板顶部 `a.ak-menu__head`（眼镜 +「阅读设置」+ 右向箭头）整块链接至 `Special:ReadingPreferences`，不再额外放「整页打开」与关闭按钮。
  - **桌面与平板（`≥ 640px`）**：调用 `show()` 以非模态下拉卡片展示，固定贴在页眉底线下方、右缘与工具区对齐；点击外部或按 `Esc` 收起。
  - **手机端（`≤ 639px`）**：调用 `showModal()` 以居中模态框展示（带遮罩、轻微毛玻璃并锁定页面滚动）；点击遮罩或按 `Esc` 收起。
- **无 JS 回退（`Special:ReadingPreferences`）**：
  - 无 JS 环境下，点击眼镜图标直接跳转至该特殊页面，展示原生 `form.ak-prefs` 表单（`fieldset.ak-pref` 分段单选开关，选中态由 `label:has(input:checked)` 绘制）。
  - 提交表单后由服务端保存并 `302` 跳转回 `returnto` 原页；「恢复默认设置」以 `name=reset` 提交清空偏好。
  - 有 JS 访问该页时，更改选项立刻生效，「保存」按钮自动隐藏，并保留「恢复默认设置」与「返回」（同源来路调用 `history.back()` 还原阅读位置，否则沿 `returnto` 链接返回）。

::: details 为什么面板 `<dialog>` 必须放在 `</header>` 外面？
面板虽共享页眉配色，但不能嵌套在 `<header>` 子树内，原因有二：

1. 在 `< 1120px` 下，眼镜按钮位于 `⋮` 工具卡片内部；打开面板时会自动收起 `⋮` 卡片，如果 `<dialog>` 位于卡片子树内会被一并隐藏。
2. 如果活动主题为页眉启用了毛玻璃（`backdrop-filter`），`.ak-header` 会成为内部 `position: fixed` 元素的包含块，破坏面板相对视口的定位。

因此面板统一放在 `</header>` 之后，并在 `tokens.css`（构建脚本中的 `CHROME_SELECTOR`）与 `chrome/header.css` 中将 `.ak-prefs-panel` 与 `.ak-header` 并列，保证视觉完全一致。
:::

## 表单示例

```html demo
<form class="ak-prefs" onsubmit="return false">
  <fieldset class="ak-pref">
    <legend class="ak-pref__label">外观</legend>
    <div class="ak-seg ak-seg--lg" role="radiogroup" aria-label="外观">
      <label><input type="radio" name="demo-theme" value="os" checked><span>跟随系统</span></label>
      <label><input type="radio" name="demo-theme" value="day"><span>亮</span></label>
      <label><input type="radio" name="demo-theme" value="night"><span>暗</span></label>
    </div>
  </fieldset>
  <fieldset class="ak-pref">
    <legend class="ak-pref__label">章节折叠</legend>
    <div class="ak-seg ak-seg--lg" role="radiogroup" aria-label="章节折叠">
      <label><input type="radio" name="demo-sections-on" value="on" checked><span>开启</span></label>
      <label><input type="radio" name="demo-sections-on" value="off"><span>关闭</span></label>
    </div>
  </fieldset>
  <fieldset class="ak-pref">
    <legend class="ak-pref__label">章节默认</legend>
    <div class="ak-seg ak-seg--lg" role="radiogroup" aria-label="章节默认">
      <label><input type="radio" name="demo-sections" value="expand" checked><span>展开</span></label>
      <label><input type="radio" name="demo-sections" value="collapse"><span>收起</span></label>
    </div>
  </fieldset>
  <fieldset class="ak-pref">
    <legend class="ak-pref__label">字号</legend>
    <div class="ak-seg ak-seg--lg ak-seg--font" role="radiogroup" aria-label="字号">
      <label><input type="radio" name="demo-font" value="xsmall"><span>极小</span></label>
      <label><input type="radio" name="demo-font" value="small"><span>小</span></label>
      <label><input type="radio" name="demo-font" value="regular" checked><span>中</span></label>
      <label><input type="radio" name="demo-font" value="large"><span>大</span></label>
    </div>
  </fieldset>
  <fieldset class="ak-pref">
    <legend class="ak-pref__label">表格字号</legend>
    <div class="ak-seg ak-seg--lg" role="radiogroup" aria-label="表格字号">
      <label><input type="radio" name="demo-table" value="auto" checked><span>跟随正文</span></label>
      <label><input type="radio" name="demo-table" value="xsmall"><span>极小</span></label>
    </div>
  </fieldset>
  <div class="ak-prefs__actions"><button type="submit" class="ak-btn ak-btn--primary">保存</button><button type="button" class="ak-btn">恢复默认设置</button><a class="ak-btn" href="#">返回</a></div>
</form>
```

示例表单未挂载 `data-pref` 属性，点击仅演示分段选中效果，不会改动文档站设置；真实页面在有 JS 时会自动隐藏「保存」按钮。

## 为什么保存在本机、不跟随账号

阅读设置全部保存在当前设备本机，即使登录账号也不会跨设备同步。因为这几项偏好都强绑定于**当前这块屏幕**：6 英寸手机与 27 英寸显示器需要的字号截然不同，表格缩小往往只在手机端需要，章节折叠在窄屏用于快速导航、在宽屏则是多余干扰，「跟随系统」本身也只对当前设备有意义。如果跨设备同步，用户在电脑上调大字号反而会把手机上的数据表撑爆。这也是行业内的通用做法：

| 产品 | 做法 |
|---|---|
| MediaWiki 手机版（Minerva + MobileFrontend） | 原 `Special:MobileOptions` 的「展开章节」与字号同样存在本机 `localStorage`（`expandSections` 与 `userFontSize`），不写入用户选项（参考 [T281296](https://phabricator.wikimedia.org/T281296)、[MediaWiki 支持台讨论](https://www.mediawiki.org/wiki/Topic:W2t1mon04m4n29hr)）。 |
| Wikipedia 桌面版（Vector 2022） | 登录用户虽存入用户选项，但桌面端与移动端是两套独立皮肤、各自存储，字号不会跨端互相覆盖。 |
| X（Twitter）「显示」 | 字号、主题色与背景按浏览器保存，明确提示「影响此浏览器上的所有账号」，手机 App 单独存储。 |
| YouTube 外观 | 浅色、深色与跟随设备存储在当前浏览器的 Cookie 中，不跟随 Google 账号。 |
| Discord 外观 | 主题默认按设备存储，需手动开启跨端同步开关；文字大小与界面缩放始终按设备保存。 |
| 浏览器与操作系统 | Chrome 开启账号同步也不会同步页面缩放与字号；iOS 与 macOS 的「文字大小」均按单台设备独立生效。 |

基于上述原则：有 JS 时所有访客统一写入本机 `localStorage`；无 JS 时登录用户写入本机 **Cookie**（既不跨设备，又不影响匿名页面进 CDN 缓存），不写入 MediaWiki 用户选项；匿名无 JS 访客则不作持久化，并在特殊页给出说明。

## 偏好类名与运行机制

五项阅读设置沿用 MediaWiki 核心 clientPrefs 的类名规范，全部挂在 `<html>` 元素上：

```html
<html class="skin-theme-clientpref-os ak-sections-on-clientpref-auto ak-sections-clientpref-expand ak-font-size-clientpref-regular ak-table-font-size-clientpref-auto">
```

CSS（`base/sections.css`、`base/typography.css`、`base/tables.css`）只识别 `<html>` 上的类名，与底层存储方式解耦。

::: details 客户端脚本行为与 MediaWiki 1.43 核心限制
- **自动适配宿主**：`client-prefs.js` 在检测到 `<html>` 上已有对应类名且存在 `mw.user.clientPrefs` 时交给宿主处理；在预览站或站外环境中，直接更新 `<html>` 类名并写入 `localStorage['mwclientpreferences']`（格式为 `"feature-clientpref-value,…"`，与 Skin:Arknights 的 `inline.js` 一致）。
- **站点默认主题**：默认主题为 `os`。当站点默认主题不是跟随系统时，宿主在 `<html data-akds-theme-default="day | night">` 上声明，「恢复默认设置」将以此值为准。
- **章节折叠同步与兼容**：未配置时服务端不预勾选项，`client-prefs.js` 按当前视口亮起 `on` 或 `off`；当值为 `auto` 且视口跨过 `639px` 时自动刷新。脚本同时将旧值 `mobile` 兼容映射为 `auto`、`all` 映射为 `on`。每次偏好变更都会在 `document` 上派发 `akds:pref` 事件，`sections.js` 监听该事件并即时更新页面。
- **为何不由 MediaWiki 1.43 核心直接托管**：1.43 的 `clientPrefEnabled` 仅对匿名用户生效（写 Cookie 且要求服务端先输出默认类），登录用户调用 `mw.user.clientPrefs.set()` 会直接抛错，也不会为登录用户读取偏好；同时 1.43 尚未支持在 `skin.json` 中声明 `ClientPreferences`。因此需要由皮肤宿主接管存储（详见[皮肤接入总览](/guide/mediawiki)）。
:::

## 线上皮肤 Skin:Arknights 的实现

| 模块 | 实现方案 |
|---|---|
| **偏好存储** | 关闭核心 `clientPrefEnabled`，**所有访客**（无论是否登录）均存本机 `localStorage['mwclientpreferences']`，由 `inline.js` 在首帧绘制前注入 `<html>` 类名，不跨设备同步。`clientPrefs.js` 覆写 `mw.user.clientPrefs.set` 指向同一存储，让 `client-prefs.js` 与现网小工具的调用统一落入此处，避免匿名值写入核心不读回的 Cookie 或登录调用抛错。 |
| **服务端输出默认类** | `getHtmlElementAttributes()` 输出五项默认类（章节折叠为 `auto`）。登录用户若存在 `mwclientpreferences` Cookie（无 JS 时经特殊页保存），则按 Cookie 值输出；页面加载后若本机 `localStorage` 有值，再由 `inline.js` 覆盖。匿名访客服务端不读 Cookie，确保页面 HTML 永远稳定进 CDN 缓存。当 `$wgArknightsThemeDefault` 不为 `os` 时，额外输出 `data-akds-theme-default`。 |
| **特殊页面** | 在 `skin.json` 的 `SpecialPages` 中注册 `SpecialReadingPreferences extends UnlistedSpecialPage`（中文别名「阅读设置」）。GET 渲染表单（未设章节折叠时不预勾，有 JS 时由 `client-prefs.js` 按 `<html>` 类同步选中态）；POST 校验 CSRF Token 后，仅为登录用户写入本机 `mwclientpreferences` Cookie（`name=reset` 清空），再 `302` 重定向回 `returnto` / `returntoquery`。匿名访客无 JS 时不写 Cookie（避免拆分 CDN 缓存），仅展示提示文案。 |
| **入口与双端复用** | `getTemplateData` 为页眉眼镜图标生成指向 `Special:ReadingPreferences` 的链接，并附带 `SkinComponentUtils::getReturnToParam()` 参数。`Header.mustache` 输出 `a.ak-header__prefs` 与 `dialog.ak-prefs-panel`；面板内表单为特殊页表单的紧凑变体 `.ak-prefs--panel`，由同一个 PHP 组件和 `ReadingPreferences.mustache` 模板渲染两处。 |
| **不迁移 `mf-font-size`** | 不自动迁移旧手机版的字号设置。原 MobileFrontend 的 `small` 实际是默认档，且仅缩放 `<p>` 且限于移动端；而 `ak-font-size` 会缩放整个正文区域并在桌面端同步生效，档位无法一一对应，强行迁移会导致手机调过字号的读者在电脑上意外变样。 |
| **脚本接入** | `scripts/sync-design-system.sh` 的 `FILES` 纳入 `client-prefs.js` 与 `sections.js`，并在 `skin.js` 中引入；在 `wikipage.content` 钩子触发后调用 `akdsSections.init`；将 `window.akdsScrollLock` 绑定至皮肤的滚动锁供手机端模态面板使用。 |

## CSS 参考

<CssClasses :files="['chrome/prefs.css', 'components/seg.css']" />

<CssSelectors :files="['chrome/prefs.css', 'components/seg.css']" />
