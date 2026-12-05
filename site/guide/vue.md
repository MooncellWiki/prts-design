# 在 Vue / 小工具中使用

`@mooncellwiki/prts-design-vue` 是 PRTS Design 的 Vue 3 组件库。每个组件都输出与纯 CSS 版本完全一致的 `.ak-*` 结构，同时帮你处理好 `v-model` 状态管理、键盘操作和无障碍属性。

::: warning 实验阶段
Vue 组件库目前处于「实验中」状态，部分组件的 API 后续仍可能调整。
:::

## 安装与起步

```sh
pnpm add @mooncellwiki/prts-design-vue
```

如果是在 **prts.wiki 站外**的独立 Vue 项目中使用，同时安装 CSS 样式包：

```sh
pnpm add @mooncellwiki/prts-design-css
```

在应用或小工具的最外层包裹 `<AkScope>`，然后按需引入组件：

```vue
<script setup lang="ts">
// 站外项目直接引入样式；在 prts.wiki 中请改用下方的 mw.loader.using
import "@mooncellwiki/prts-design-css";
import { AkButton, AkScope } from "@mooncellwiki/prts-design-vue";
</script>

<template>
  <AkScope>
    <AkButton variant="primary">开始行动</AkButton>
  </AkScope>
</template>
```

## 不同环境下的样式来源

Vue 组件库**本身不打包 CSS**，具体样式从哪里加载，取决于你的代码运行在什么环境：

| 运行环境 | 如何加载样式 | 样式作用域 | 明暗主题来源 |
|---|---|---|---|
| **prts.wiki（Arknights 皮肤）** | 皮肤已内置全套样式，什么都不用做 | 自动生效（包裹 `<AkScope>` 也没副作用） | 自动跟随皮肤 |
| **prts.wiki（其他皮肤，如 Vector 2022）** | 挂载前调用 `await mw.loader.using(["skins.arknights.components"])`（如需官网字体再加 `"skins.arknights.fonts"`）。在 Arknights 皮肤下该调用会自动跳过 | 根节点必须包裹 `<AkScope>` | 跟随页面主题类，或用 `<AkScope theme>` 强制指定 |
| **站外独立项目** | `import "@mooncellwiki/prts-design-css"`（或按[纯 HTML 指南](/guide/html)引入单文件 CSS） | 根节点必须包裹 `<AkScope>` | 跟随 `html[data-theme]`、系统偏好或 `<AkScope theme>` |

因此，编写 `prts-widgets` 等小工具时，**推荐始终在根节点包裹一层 `<AkScope>`，并在挂载前调用 `mw.loader.using(["skins.arknights.components"])`**。这样同一份代码无论运行在 Arknights 皮肤还是 Vector 2022 下，外观都能保持一致。

::: details 为什么包一层 `<AkScope>` 就能在不同皮肤下保持一致？
`<AkScope>`（对应 `class="ak-scope"`）做了两件事：

1. **提供统一的排版基准**：组件的字体、字号、行高、文字颜色都挂在 `.ak-scope` 上，不依赖宿主页面的 `<body>`。
2. **隔离宿主样式干扰**：在非 Arknights 皮肤或站外页面中，`scope.css` 会自动屏蔽宿主对 `h1`–`h6`、`p`、`img`、`code` 和全局链接的侵入规则，同时为组件内部的原生表单元素和焦点环补齐与 Arknights 皮肤一致的外观。

组件内部直接书写的普通正文（不带 `ak-` 类、也不在 `ak-not-prose` 内的段落或列表）不受影响，仍沿用宿主页面自己的正文排版。详见[作用域](/components/scope)。
:::

### 独立样式包中不包含的内容

- **自托管字体**：站外或未加载 `skins.arknights.fonts` 时，会自动回退到 Oswald、Chakra Petch 及系统字体。
- **游戏图片素材**：道具图、头像等资源地址由调用方通过 props 传入（在 prts.wiki 线上通常是 `media.prts.wiki` 地址）。裸道具底框（`.ak-item--bare`）在站外默认不显示，如需使用可自行覆写 `--ak-item-bg-1` 至 `--ak-item-bg-6`。
- **MediaWiki 专属样式**：Codex 颜色桥接（`bridge-codex.css`）、Wiki 正文样式（`base/`）和皮肤骨架（`chrome/`）均不在默认组件入口中。

## 常见用法与 API 约定

```vue
<script setup lang="ts">
import { ref } from "vue";
import { AkButton, AkTabPane, AkTabs } from "@mooncellwiki/prts-design-vue";

const tab = ref("skill");
</script>

<template>
  <AkTabs v-model="tab">
    <AkTabPane name="skill" tab="技能">技能内容</AkTabPane>
    <AkTabPane name="module" tab="模组">模组内容</AkTabPane>
  </AkTabs>
  <AkButton variant="primary" icon="edit">编辑</AkButton>
</template>
```

组件 API 设计参考了 Naive UI 的常见习惯，降低上手成本：

- **双向绑定**：主状态统一使用默认 `v-model`。
- **外观与尺寸**：外观风格统一用 `variant`，尺寸统一用 `size`。
- **无障碍命名**：`label` 属性专门用作无障碍名称（`aria-label`），不会用来控制布尔开关。
- **内联图标**：`<AkIcon name="search" />` 直接输出内联 SVG，不依赖页面中是否存在 SVG Sprite。
- **实时 API 文档**：每个组件页的「Vue API」表格直接从组件的 TypeScript 类型与注释自动提取，与代码始终同步。

## 本地开发与预览

在本仓库开发组件时，可以使用 Storybook 直观查看组件在不同宿主（Arknights 皮肤 / Vector 2022 / 站外）下的实际表现：

```sh
pnpm install       # 安装依赖
pnpm storybook     # 启动 Storybook（:6006），工具栏可切换「宿主」与主题
pnpm dev:docs      # 启动文档站
pnpm typecheck     # TypeScript 类型检查
```

新增组件的完整流程请查看[贡献组件与开发规范](/guide/contributing)。
