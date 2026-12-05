# @mooncellwiki/prts-design-vue

PRTS Design（明日方舟网页设计系统）的 Vue 3 组件库。组件输出与纯 CSS 版本完全一致的 `.ak-*` 结构，并内置状态管理（`v-model`）、键盘交互与无障碍支持。

组件库本身**不打包 CSS**，样式根据运行环境由外部提供：

| 运行环境 | 样式引入方式 |
|---|---|
| prts.wiki（Arknights 皮肤） | 皮肤已内置样式，无需额外引入 |
| prts.wiki（其他皮肤，如 Vector 2022） | 挂载前执行 `await mw.loader.using(["skins.arknights.components"])`（在 Arknights 皮肤下会自动跳过） |
| 站外项目 | `import "@mooncellwiki/prts-design-css"`（可选 peer 依赖） |

## 基本用法

在应用或小工具根节点包裹 `<AkScope>`，即可隔离宿主页面样式干扰并获得一致的排版基准；传入 `theme="dark"` 或 `theme="light"` 可固定局部主题。

```ts
import { AkButton, AkScope, AkTabPane, AkTabs } from "@mooncellwiki/prts-design-vue";
```

组件 API 风格参考 Naive UI（主状态统一使用 `v-model`，外观使用 `variant`，`label` 专门用于无障碍名称）。道具图、头像等游戏素材地址由调用方通过 props 传入。

许可协议：MIT · 详细文档：[在 Vue 中使用](https://mooncellwiki.github.io/prts-design/guide/vue) · [Storybook](https://mooncellwiki.github.io/prts-design/storybook/)
