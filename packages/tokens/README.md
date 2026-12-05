# @mooncellwiki/prts-design-tokens

PRTS Design（明日方舟网页设计系统）的设计变量包，采用 W3C DTCG 格式维护。

## 包含内容

- `src/**/*.json5`：设计变量源文件，包含基础色板、字体、间距、动效、层级、明暗语义变量、页眉与活动主题接口、移动端及低分屏适配，以及 MediaWiki Codex 桥接定义。
- `tokens.css`：可直接引入的 CSS 变量文件，支持浅色、深色、跟随系统、局部主题（`.ak-scope[data-theme]`）及高对比度模式。
- `tokens.json`：结构化 JSON 数据，记录每个变量的 CSS 名称以及浅色/深色解析值。

## 使用方式

如果你只需要设计变量（无需组件样式），可直接引入：

```js
import "@mooncellwiki/prts-design-tokens/tokens.css";
```

> 仓库内修改 `src/` 下的源文件后，运行 `pnpm tokens` 重新生成产物。

许可协议：MIT · 详细文档：[色彩与设计变量](https://mooncellwiki.github.io/prts-design/foundations/color)
