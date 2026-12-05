---
title: 统计数字 Stat
component: stat
---

统计数字用于突出展示单个关键指标，由小号大写名称（overline）、大号 Bender 数值和可选的升降变化量组成。默认呈现为顶边带 2px 主色条的独立小卡片（最窄 120px），成组放进 `AkStatRow` 后会自动平铺并在空间不足时换行；设置 `inline` 后则切换为「名称 数值」单行形态，方便嵌入正文或表格。

## 一排统计、变化量与单位

通过 `label` 指定指标名称，通过 `value` 显示核心数值（组件会原样展示传入内容，千分位等格式需由调用方预先格式化）。

可以通过 `#prefix` 与 `#suffix` 插槽在数值前后添加符号或单位，其中 `#suffix` 会自动渲染为半号小字（例如 `2.3k` 中的 `k`）。传入 `delta` 可展示增减变化量，颜色取自游戏富文本的增益与减益色；升降方向默认根据文本开头的 `+` 或 `-` 自动判断，也可以通过 `trend` 显式指定。

@demo Stat/Basic

## 行内形态

@demo Stat/Inline

## Vue API

### AkStat

<PropsTable of="AkStat" />

### AkStatRow

用于排布一排统计卡片的容器组件，输出 `div.ak-stat-row`，采用 `repeat(auto-fit, minmax(120px, 1fr))` 网格布局，间距 12px，仅提供默认插槽。

## CSS 实现

纯 HTML 或模板中，将多个 `.ak-stat` 放入 `.ak-stat-row` 即可自动完成响应式栅格排布；需要单行形态时为 `.ak-stat` 添加 `.ak-stat--inline`。`.ak-stat` 内置 `box-sizing: border-box`，在窄屏下不会撑破外层容器。

```html
<div class="ak-stat-row">
  <div class="ak-stat">
    <span class="ak-stat__label">干员总数</span>
    <span class="ak-stat__value">342<small>名</small></span>
    <span class="ak-stat__delta ak-stat__delta--up">+4 本版本</span>
  </div>
</div>
```

<CssClasses :files="['components/stat.css']" />
