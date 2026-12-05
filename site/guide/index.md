# 认识 PRTS Design

PRTS Design 是一套以《明日方舟》官网和游戏 UI 为参考打造的网页设计系统，最初为 [prts.wiki](https://prts.wiki/) 的新版皮肤而建，同时也适用于 Wiki 模板、站内小工具以及独立的静态或 Vue 网页。

它的目标不是给通用后台「换一层黑蓝配色」，而是从配色、字体、几何装饰到游戏数据组件，完整建立一套贴合方舟世界观、又适合长文阅读与高密度数据检索的网页体系。

## 三层架构

为了让不同技术栈的场景都能共用同一套视觉标准，PRTS Design 拆分为三层独立交付物：

| 层级 | 包 / 目录 | 作用 | 适用人群 |
|---|---|---|---|
| **设计变量** | `@mooncellwiki/prts-design-tokens`<br>（`packages/tokens/`） | 维护颜色、字体、间距、动效等设计变量，自动生成 `tokens.css` 与 `tokens.json` | 所有开发者；Wiki 模板可在 TemplateStyles 中直接写 `var(--ak-accent)` |
| **纯 CSS 样式** | `@mooncellwiki/prts-design-css`<br>（`packages/css/`） | 框架无关的完整组件样式表，可由 MediaWiki 皮肤加载或独立引入 | Wiki 模板/Lua 作者、静态页面、非 Vue 小工具 |
| **Vue 3 组件** | `@mooncellwiki/prts-design-vue`<br>（`packages/vue/`） | 封装交互状态、键盘导航与无障碍属性的 Vue 3 组件 | prts-widgets 或其他 Vue 3 项目开发者 |

除此之外，仓库还提供**文档站**（`site/`）用于查阅规范与示例，以及 **Storybook**（`.storybook/`）用于组件交互调试和视觉走查。

::: tip CSS 是唯一的样式来源
Vue 组件本身**不附带任何私有样式**，它只负责渲染约定的 `.ak-*` HTML 结构并处理交互逻辑。

因此，你在每个组件文档的「HTML」页签中看到的代码，就是组件实际渲染出来的结构——在 Wiki 模板或纯 HTML 里照着写，外观就会和 Vue 版完全一致。
:::

## 按场景选择接入方式

- **纯 HTML / 静态页 / 后端模板**：引入一份 CSS 文件，外层包上 `class="ak-scope"` 即可使用。详见[在纯 HTML 中使用](/guide/html)。
- **Vue 3 / prts-widgets 小工具**：安装 Vue 组件包并在外层包裹 `<AkScope>`，样式自动按运行环境加载。详见[在 Vue / 小工具中使用](/guide/vue)。
- **prts.wiki 模板与 Lua 模块**：皮肤已内置组件样式，模板直接输出约定结构即可，无需自带样式。详见[在 Wiki 模板中使用](/guide/templates)。
- **MediaWiki 皮肤部署与维护**：查看[皮肤接入总览](/guide/mediawiki)了解模块拆分、骨架结构与上线流程。

## 样式分层一览

从底层变量到具体页面，整套 CSS 按以下顺序由基础到具体逐层叠加（详细加载顺序见[资源模块与加载顺序](/guide/resourceloader)）：

| 分层 | 负责内容 | 源码目录（`packages/css/src/`） | 相关文档 |
|---|---|---|---|
| 基础变量与作用域 | 颜色、字体、尺寸、动效、明暗主题、Codex 桥接与排版基准 | `tokens.css` · `bridge-codex.css` · `scope.css` | [色彩](/foundations/color) · [作用域](/components/scope) |
| MediaWiki 内容样式 | 标题、表格、目录、图库、消息框等原生 wikitext 产物美化 | `base/` | [MediaWiki 内容样式](/content/) |
| 通用组件 | 按钮、表单、卡片、标签页、对话框等通用 UI 组件 | `components/` | [组件总览](/components/) |
| 方舟专属样式 | 斜纹、网点等装饰元素，以及干员卡、技能表、道具等业务组件 | `decor/` · `arknights/` | [方舟装饰元素](/foundations/decoration) · [方舟专属组件](/components/#arknights) |
| 皮肤骨架 | 页眉、头图、侧栏、页面头、目录、页脚与搜索面板 | `chrome/` | [皮肤骨架](/chrome/) |
| 整页样例 | 首页、干员页、一览页等真实场景的完整拼装示例 | `preview/` | [整页样例](/patterns/) |

## 组件实现状态

每个组件页顶部都会标明 CSS 与 Vue 两种实现目前的成熟度：

| 状态 | 含义 |
|---|---|
| <span class="akd-status is-ready">稳定可用</span> | 已在皮肤或整页样例中实际验证，结构与类名稳定，后续变动会同步更新文档 |
| <span class="akd-status is-experimental">实验中</span> | 处于早期阶段，API 仍可能微调；欢迎试用并反馈问题 |
| <span class="akd-status is-deprecated">已弃用</span> | 计划移除，文档中会指明替代方案 |
| <span class="akd-status">规划中</span> | 已列入清单，尚未开始实现 |

目前绝大多数组件的 CSS 实现为「稳定可用」，Vue 3 实现统一处于「实验中」。

## 三个核心视觉特征

1. **克制的黑白灰配青蓝**：大面积采用黑、白、灰呈现内容；青色 `#18D1FF`（深色）与蓝色 `#0098DC`（浅色）专门用于选中、链接与主要操作；黄色作次要强调；红色只留给危险操作或 NEW 提示。
2. **彻底的直角几何语言**：不用圆角卡片，不用霓虹发光，也不做 45° 切角；层级与状态通过色条、黑白反色、角标三角、斜纹与半调网点来表达。
3. **地位等同的明暗双主题**：游戏本身同时包含深色的作战终端与浅色的档案界面。PRTS Design 将「终端（深色）」与「档案（浅色）」作为同等标准来设计，并兼容 MediaWiki 1.43 的客户端偏好机制与 Codex 核心界面。

::: info 关于项目名与皮肤名
- **PRTS Design**：本设计系统仓库（包含设计变量、CSS、Vue 组件与文档），对应的 npm 包名为 `@mooncellwiki/prts-design-*`，CSS 类名前缀为 `ak-`，变量前缀为 `--ak-`。
- **Skin:Arknights**：实际部署在 prts.wiki 上的 MediaWiki 生产皮肤（[mediawiki-skins-Arknights](https://github.com/MooncellWiki/mediawiki-skins-Arknights)），资源模块前缀为 `skins.arknights.*`。
- **`skin/` 目录（AKDS）**：本仓库内置的轻量皮肤骨架参考实现，沿用了早期的扩展标识 `AKDS` 与 `skins.akds.*`。两者的详细对照见[皮肤接入总览](/guide/mediawiki)。
:::
