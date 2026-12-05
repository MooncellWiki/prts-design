# 贡献组件与开发规范

欢迎参与 PRTS Design 的组件开发与样式维护。本页介绍新增一个组件的完整流程、CSS/Vue 编码约定、仓库结构以及改完样式后的验证方法。

## 一个组件包含哪些文件

每个组件由以下五个固定位置的文件组成：

```text
packages/css/src/<分层>/<组件>.css         纯 CSS 实现（唯一样式来源），并在同层 index.css 引入
packages/vue/src/components/<Name>/
  Ak<Name>.vue                             Vue 3 实现（仅负责 DOM 结构、交互与无障碍，不写样式）
  Ak<Name>.stories.ts                      Storybook 配置（含 Playground 与各个示例）
  demos/*.vue                              交互示例（文档站与 Storybook 共用）
site/<components|arknights>/<id>.md        组件文档页（需要子页签时使用目录结构）
site/.vitepress/entries/<分组>.ts          组件元数据注册（侧栏、组件总览与页头自动读取）
```

## 新增组件的 7 个步骤

1. **编写 CSS 样式**：在 `packages/css/src/components/`（通用组件）或 `packages/css/src/arknights/`（方舟组件）新增样式表，并在同目录的 `index.css` 中按正确位置 `@import`。完成后运行 `node scripts/css-order.ts --write` 同步到 `skin/skin.json`。
2. **编写 Vue 组件**：
   - 在 `defineProps` 中为每个 prop 写清楚一行 JSDoc 注释，文档站的「Vue API」表格会直接读取它。
   - 组件内只拼接 `.ak-*` 类名，不写 `<style>`；交互型组件提供 `v-model`，并按 WAI-ARIA 规范补全键盘操作与 ARIA 属性。
   - `label` 专门用作无障碍名称（字符串，`aria-label`），不要当作布尔开关；布尔 prop 采用正向命名（例如用 `tip: false` 而不是 `noTip: true`）。
   - 对于「容器 + 子项」类组件（如 `AkTabs` + `AkTabPane`），由父组件直接读取默认插槽内容并渲染，避免使用 `provide/inject` 异步注册，以保证首帧渲染与 SSR 完整。
3. **编写交互示例**：在 `demos/` 下按场景拆分示例（如 `Variants.vue`、`Sizes.vue`），文件名即为 Storybook 的 story 名。
4. **配置 Storybook**：在 `Ak<Name>.stories.ts` 中导出各个示例（如 `export const Variants: Story = { name: "变体", ...demo(VariantsDemo) }`，`name` 必须为字符串字面量）。
5. **编写文档页**：
   - 使用独占一行的 `@demo <Name>/<Demo>` 嵌入实时交互示例（自动生成 Vue 与 HTML 源码页签）。
   - 使用 `<PropsTable of="AkX" />` 自动生成 Vue API 表格。
   - 使用 `<CssClasses :files="['components/x.css']" />` 自动提取样式类名。
   - 正文中如果出现双花括号模板名（如 <code v-pre>{{Cbox2}}</code>），请用 `<code v-pre>` 包裹，防止被 Vue 当成插值解析。
6. **注册组件元数据**：在 `site/.vitepress/entries/` 对应分组文件中添加条目（包含 `category`、中英文名、一句话说明、源码路径、状态等）。
7. **导出组件**：在 `packages/vue/src/index.ts` 导出新组件与公开类型，运行 `pnpm build` 验证构建产物。

## 命名与编码约定

### 类名与变量

- **BEM-lite 命名**：统一前缀 `ak-`，结构为 `.ak-{block}`、`.ak-{block}__{elem}`、`.ak-{block}--{mod}`。
- **状态表示**：优先使用原生属性与 ARIA 属性（如 `[disabled]`、`[open]`、`[aria-pressed="true"]`、`[aria-selected="true"]`），自定义状态类统一使用 `.is-*`。
- **数据属性驱动配色**：稀有度用 `data-rarity`，职业用 `data-prof`，局部主题用 `data-theme`，模组类型用 `data-color`。
- **公开与私有变量**：所有跨组件公开的设计变量统一使用 `--ak-*`，组件内部临时计算或覆写用的私有变量使用 `--_x`（如 `--_c`、`--_s`）。
- **禁止硬编码色值与魔法数字**：颜色一律引用语义变量，间距与字号引用对应设计变量。

### 视觉与交互底线

- **渐进增强**：组件在没有 JS 的环境下也应保证内容可读、基本功能可用（例如折叠用原生 `<details>`，搜索栏先输出原生 `<form>`）。
- **遵守几何规范**：保持直角、不做 45° 切角；同时带粗色条和 1px 细框的容器，使用 `border-image` 实现直角拼接（详见[方舟装饰元素 · 色条与细框](/foundations/decoration#色条与细框)）。
- **防止移动端溢出**：任何设置 `width: 100%` 或 `min-width` 的组件，必须显式声明 `box-sizing: border-box`（MediaWiki 没有全局重置），避免 padding 撑宽页面导致移动端整体缩放。
- **正确标记 `ak-not-prose`**：整块可点击或会放进 Wiki 正文的组件，最外层加上 `ak-not-prose`；如果是以 `<a>` 为根节点且自定义文字颜色的组件，需要显式把颜色规则覆盖到 `:visited`、`:hover`、`:active` 上，防止被宿主页面的链接伪类规则覆盖。

### 跨宿主一致性要求

由于组件样式还会通过 `standalone.css` 或 `skins.arknights.components` 运行在 Vector 2022 和站外页面（没有 `base/`、`chrome/`、字体和游戏素材），编写组件 CSS 时必须满足：

- **不依赖 `body` 或 `base/` 的样式**：组件所需的字体、字号、行高、外边距和表格边框必须用变量在组件自身写明（`scope.css` 只提供正文级基准）。
- **标题标签做好优先级防护**：如果组件允许用户自由选择 `h1`–`h6` 标签，除了单个类选择器外，请补写 `:is(h1, h2, h3, h4, h5, h6).ak-x`，避免被 Vector 2022 的 `.mw-body h3` 覆盖。
- **屏幕阅读器隐藏文案**：统一使用 `utilities.css` 中的 `.ak-sr-only`。
- **不直接 `url()` 写死游戏素材**：图片路径通过皮肤素材变量读取（如 `var(--ak-item-bg-1, none)`），在站外自动回退。

## 仓库目录结构

```text
packages/
  tokens/src/        设计变量源（W3C DTCG JSON5），运行 pnpm tokens 生成 tokens.css 与 tokens.json
  css/src/           纯 CSS 样式实现：
    tokens.css       自动生成的设计变量与主题规则（勿手改）
    bridge-codex.css 自动生成的 MediaWiki Codex 桥接（仅 Arknights 皮肤使用）
    scope.css        样式作用域与跨宿主隔离规则
    fonts.css        自托管字体声明（由 scripts/fetch-fonts.py 生成）
    base/            MediaWiki 原生内容排版、表格、表单与特殊页面样式
    components/      通用组件样式（末尾固定为 title-reset.css 与 keyframes.css）
    decor/           方舟装饰元素样式（斜纹、网点、角标等）
    arknights/       方舟专属业务组件样式（末尾固定为 table-numerals.css）
    chrome/          皮肤骨架样式（末尾固定为 responsive.css）
    utilities.css    通用原子工具类
    forced-colors.css Windows 高对比度强制色模式适配（组件层末尾加载）
    index.css        皮肤全套样式总入口
    standalone.css   独立组件包入口（npm 默认入口）
    *.js             皮肤与预览共用的交互脚本（搜索面板、侧栏树、阅读设置、章节折叠）
  vue/src/           Vue 3 组件实现与 demos
skin/                MediaWiki 皮肤参考骨架
preview/             整页样例（源文件在 _src/，由 scripts/build-preview.py 生成）
site/                VitePress 文档站
.storybook/          Storybook 配置
scripts/             构建、顺序校验与现网数据抓取脚本
e2e/                 Playwright 自动化测试（跨宿主比对 / 计算样式快照 / Storybook 巡检）
```

## 修改 CSS 后的验证流程

首次运行端到端测试前，先安装 Playwright 无头浏览器：

```sh
pnpm exec playwright install --only-shell chromium
```

### 1. 修改设计变量后

改动 `packages/tokens/src/` 中的 JSON5 源文件后，运行以下命令重新生成产物（CI 会校验生成物是否最新）：

```sh
pnpm tokens
```

### 2. 重构样式时：比对计算样式快照

当你进行「不应改变视觉效果」的样式重构时，可以通过计算样式快照逐元素核对差异（涵盖浅色、深色、跟随系统、平板、手机与活动主题）：

```sh
pnpm e2e --project=snapshots -u   # 修改前：采集基准快照到 _verify/snapshots/（不入库）
pnpm e2e --project=snapshots      # 修改后：逐元素、逐属性比对差异
```

如有差异，可运行 `pnpm exec playwright show-report` 查看完整的元素与属性差异列表。

### 3. 修改组件或 `scope.css` 后：校验跨宿主一致性

确保同一个组件在 **Arknights 皮肤**、**Vector 2022（含现网 `Common.css`）** 和 **站外纯 HTML** 三种环境下外观完全一致：

```sh
python3 scripts/build-preview.py  # 若改动了 preview/_src/pages/gallery.html 需先重新生成
pnpm e2e --project=hosts          # 在三种宿主 × 明暗主题 × 静态/悬停/聚焦/已访问态下逐项比对
```

日常调试也可以直接打开 `preview/gallery.html?host=vector&theme=light`，或在 Storybook 顶部工具栏切换「宿主」进行目视检查。

::: details 关于跨宿主测试的白名单与常见差异排查
- **离线运行**：端到端测试默认拦截外站请求，Vector 2022 样式夹具已保存在 `preview/vendor/vector/`。仅当现网 MediaWiki 升级或 `Common.css` 发生较大变化时，才需要手动运行 `node scripts/fetch-vector-css.ts` 重新抓取（使用本机 Chrome 绕过 WAF）。
- **合法白名单**：极少数预期内的差异（如站外无道具底框素材、正文锚点偏移等）集中记录在 `e2e/hosts.spec.ts` 中并附原因。
- **常见失败原因**：
  1. 组件隐式依赖了 `base/` 或 `body` 继承样式 → 在组件内显式用变量补齐声明；
  2. 标题组件使用 `h1`–`h6` 却未补标签限定选择器 → 加上 `:is(h1, h2, h3, h4, h5, h6).ak-x`；
  3. 宿主全局规则渗透进组件 → 在 `scope.css` 中补充重置；
  4. 链接型组件根节点颜色被 `:visited` / `:hover` 覆盖 → 为组件根节点显式补充伪类颜色规则。
:::
