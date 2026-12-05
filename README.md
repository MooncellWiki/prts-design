<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
    <img alt="PRTS Design · 明日方舟网页设计系统" src=".github/assets/banner-light.png">
  </picture>
</p>

<p align="center">
  <a href="https://mooncellwiki.github.io/prts-design/">文档站</a> ·
  <a href="https://mooncellwiki.github.io/prts-design/storybook/">Storybook</a> ·
  <a href="https://mooncellwiki.github.io/prts-design/patterns/">整页样例</a>
</p>

# PRTS Design

明日方舟风格网页设计系统，为 [prts.wiki](https://prts.wiki/) 的新版皮肤打造。视觉参考源自[明日方舟官网](https://ak.hypergryph.com/)与游戏内 UI，分为**设计变量（Tokens）→ 纯 CSS 样式 → Vue 3 组件**三层实现。

- **克制的配色**：以大面积黑、白、灰承载内容，青蓝色专门用于选中、链接与主要操作，黄色作次要强调，红色仅用于危险或 NEW 提示。
- **统一的几何语言**：坚持直角边界，结合色条、斜纹、半调网点、角标三角、黑白反色与大写拉丁装饰字；不使用圆角卡片和霓虹辉光。
- **明暗双主题**：原生提供深色「终端」与浅色「档案」两套主题，兼容 MediaWiki 1.43 的客户端偏好设置，并自动适配 Codex 核心界面。

## NPM 发布包

| 包名 | 说明 |
|---|---|
| [`@mooncellwiki/prts-design-tokens`](https://www.npmjs.com/package/@mooncellwiki/prts-design-tokens) | 设计变量源（W3C DTCG 格式），自动生成 CSS 变量与 `tokens.json` |
| [`@mooncellwiki/prts-design-css`](https://www.npmjs.com/package/@mooncellwiki/prts-design-css) | 框架无关的纯 CSS 组件样式；默认入口为 `standalone.css`（不含自托管字体与游戏素材） |
| [`@mooncellwiki/prts-design-vue`](https://www.npmjs.com/package/@mooncellwiki/prts-design-vue) | Vue 3 组件库，负责结构、交互与无障碍，样式由宿主环境提供 |

## 快速接入

- **在纯 HTML 中使用**：引入单文件 CSS，在容器根节点添加 `class="ak-scope"`，按文档站示例的「HTML」页签编写结构即可。详见[在纯 HTML 中使用](https://mooncellwiki.github.io/prts-design/guide/html)。

  ```html
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/dist/prts-design.min.css">
  ```

- **在 Vue 3 中使用**：站外项目引入 `@mooncellwiki/prts-design-css` 并在外层包裹 `<AkScope>`；在 prts.wiki 的非 Arknights 皮肤中，挂载前先调用 `mw.loader.using`。详见[在 Vue / 小工具中使用](https://mooncellwiki.github.io/prts-design/guide/vue)。

  ```ts
  import { AkScope, AkButton } from "@mooncellwiki/prts-design-vue";
  ```

- **在 MediaWiki 皮肤中使用**：prts.wiki 线上使用的皮肤仓库为 [Skin:Arknights](https://github.com/MooncellWiki/mediawiki-skins-Arknights)，它通过同步脚本从本仓库的 `packages/css/src/` 拉取样式，所有样式改动均在本仓库维护。详见[皮肤接入总览](https://mooncellwiki.github.io/prts-design/guide/mediawiki)。

## 仓库目录

```text
packages/tokens/   设计变量源 → 生成 tokens.css 与 tokens.json
packages/css/      CSS 样式实现（MW 正文、通用组件、装饰元素、方舟组件、皮肤骨架）
packages/vue/      Vue 3 组件库（文档站示例与 Storybook 共用）
site/              VitePress 文档站
.storybook/        Storybook 组件工作台
preview/           整页预览样例（源文件位于 _src/，由 scripts/build-preview.py 生成）
skin/              MediaWiki 皮肤参考骨架
scripts/           构建脚本、样式顺序校验及数据抓取脚本
e2e/               Playwright 端到端测试（跨宿主比对、样式快照、Storybook 巡检）
```

详细结构与组件开发规范请查看[贡献组件与开发规范](https://mooncellwiki.github.io/prts-design/guide/contributing)。

## 本地开发

```bash
pnpm install        # 需要 Node 24 与 pnpm
pnpm dev:docs       # 启动文档站
pnpm storybook      # 启动 Storybook（:6006）
pnpm tokens         # 修改 packages/tokens/src/ 后重新生成变量文件
pnpm build          # 构建三个 npm 包
pnpm typecheck      # TypeScript 类型检查
pnpm e2e            # 运行端到端测试（首次需执行 pnpm exec playwright install --only-shell chromium）
```

常用维护命令：
- 修改 `preview/_src/` 后运行：`python3 scripts/build-preview.py`
- 调整 `packages/css/src/index.css` 的文件顺序后运行：`node scripts/css-order.ts --write`
- 抓取现网数据与快照的 `scripts/fetch-*` 脚本用法见各脚本头部注释

## 发版流程

三个包保持同步版本号：统一更新 `packages/*/package.json` 中的 `version` → 提交变更 → 创建标签 `git tag vX.Y.Z` → 执行 `git push --follow-tags`，随后由 `.github/workflows/release.yml` 自动发布至 npm。

## 许可协议

代码部分采用 [MIT](LICENSE) 协议授权，npm 发布包仅包含代码部分。仓库中的游戏素材（如 `preview/assets/`、`packages/css/src/img/` 等）版权归鹰角网络所有，不在 MIT 授权范围内；字体与 `preview/vendor/` 下的第三方文件及现网数据快照请遵循各自目录中的 `NOTICE` / 许可说明。
