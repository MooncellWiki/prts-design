---
title: 游戏内富文本 RichText
component: rich-text
---

用于渲染技能、天赋和关卡描述中的游戏内配色标记。游戏数据（`gamedata_const.richTextStyles`）中使用 `<@ba.vup>+50%</>` 这类标记语法，在页面上对应一组 `.ak-rt-*` 样式类。颜色直接取自游戏原色，并在浅色主题下逐一加深以达到 WCAG AA 对比度标准，完整色值见[色彩 · 游戏内富文本色](/foundations/color#游戏内富文本色)。

在 Lua 模块或 MediaWiki 模板中，只需将 `<@ba.vup>…</>` 转换为 `<span class="ak-rt-vup">…</span>` 即可；Vue 组件 `AkRichText` 则可以直接解析游戏原始标记字符串。

| 标记 | 样式类 | 含义 |
|---|---|---|
| `<@ba.vup>` | `.ak-rt-vup` | 增益数值 |
| `<@ba.vdown>` | `.ak-rt-vdown` | 减益数值 |
| `<@ba.rem>` | `.ak-rt-rem` | 提醒信息（如伤害类型） |
| `<@ba.kw>` | `.ak-rt-kw` | 关键词高亮 |
| `<@ba.talpu>` | `.ak-rt-talpu` | 潜能加成（与增益同色） |
| `<$ba.stun>` 等 | `.ak-rt-term` | 游戏术语，带虚线下划线与悬停说明 |
| `<@tu.imp>` | `.ak-rt-imp` | 重要提示 |
| `<@ba.enemy>`、`<@ba.gild>`、`<@ba.drop>`、`<@ba.acrem>` | `.ak-rt-enemy` 等 | 敌方单位、镀层、掉落与活动提醒等同名样式 |
| `mission.levelname` | `.ak-rt-level` | 关卡名称 |
| `<@ba.pn>` | `.ak-rt-pn` | 斜体备注 |

## 游戏标记

通过 `text` 传入游戏原始富文本字符串。样式标签按后缀名识别，不区分前缀命名空间——例如 `cc.vup` 与 `ba.vup` 会渲染为同一种增益色；遇到无法识别的标签时，组件会保留其中的纯文本。解析器支持标签嵌套，未闭合的标签会在末尾自动补齐，换行符会自动转为 `<br>`。

遇到 `<$ba.xxx>` 形式的术语标记时，组件会从 `terms` 对象中查找悬停说明。`terms` 的结构对应游戏数据中的 `termDescriptionDict`，键名需要包含完整前缀（例如 `ba.stun`）。

@demo RichText/Tags

## 占位符与 blackboard

游戏内的技能描述本质上是带有占位符的模板，例如 `{atk_scale:0%}`，运行时由各等级的 blackboard 数据填入实际数值。通过 `vars` 传入键值表（键名不区分大小写）即可自动完成替换与格式化：

- `:0%`：将数值乘以 100 并附加 `%`；
- `:0.0`：保留一位小数；
- 前缀 `-`：对数值取负；
- 不带格式后缀时按原样输出；未在 `vars` 中找到对应值的占位符会原样保留。

[技能全等级表](/arknights/skill-sheet)正是把同一段描述模板配上各等级的 `vars` 逐行渲染；[技能参数矩阵](/arknights/skill-matrix)则通过 `#var` 插槽将占位符渲染为可交互切换的变量位。

@demo RichText/Variables

## 手写正文快捷用法

编写普通页面文案时，不需要手动拼接游戏标记字符串。可以省略 `text`，直接通过 `variant` 指定语义样式并把内容写在默认插槽中；当 `variant="term"` 时，把术语解释传入 `tip` 属性即可。

@demo RichText/Wrap

## 数值变化（纯 CSS）

这是一对轻量的纯 CSS 工具类（没有对应的 Vue 组件）：`.ak-delta-up` 与 `.ak-delta-down` 会在数值末尾分别追加增益色 `▲` 与减益色 `▼`，适合用于版本改动对比或模组前后数值变化展示。

```html demo
<p>攻击力 <b class="ak-delta-up">610</b>　防御力 <b class="ak-delta-down">352</b>　再部署 <b class="ak-delta-down">70s</b></p>
```

## Vue API

<PropsTable of="AkRichText" />

## CSS 实现

在纯 HTML 或 MediaWiki 模板中，除了标准的 `.ak-rt-*` 类名，所有富文本样式都内置了与游戏标签对应的别名 `.ba-*`（例如 `.ba-vup`；`<@tu.imp>` 对应 `.tu-imp`），以及更直观的语义别名 `.ak-buff`（增益）和 `.ak-debuff`（减益）。使用术语高亮 `.ak-rt-term` 时，补充 `data-ak-tip="术语说明"` 即可显示悬停气泡，详见[模板编写规范](/guide/templates)。

<CssClasses :files="['arknights/rich-text.css']" />
