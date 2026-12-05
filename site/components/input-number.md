---
title: 数字输入 InputNumber
component: input-number
---

常驻显示 `−` / `+` 按钮的数字步进器，适合等级、信赖、潜能、材料数量等带有明确上下限的数值输入。

浏览器原生的 `<input type="number">` 上下调节箭头在 Chrome 等浏览器中仅在悬停或聚焦时出现；如果希望增减按钮始终可见、方便鼠标或触屏快速调整，请使用本组件。中间输入框固定宽 56px 并启用等宽数字，数值变化时不会左右跳动。

## 上下限与步长

`v-model` 绑定当前数值，内容清空时值为 `null`。

用户输入合法且位于 `[min, max]` 范围内的数字时会实时更新；如果输入超出范围或包含非数字字符，组件会在失焦或按下 `Enter` 时自动修正——超限值收束到边界值，非法文本则回退为先前的有效数值。到达下限或上限时，对应的 `−` 或 `+` 按钮会自动禁用变灰。

@demo InputNumber/Basic

## 状态与选项

- **隐藏按钮**：设置 `:show-button="false"` 只保留中间的数字输入框。
- **只读与禁用**：`readonly` 允许查看和复制数值但禁止修改（同时锁定两侧按钮）；`disabled` 禁用整个控件。
- **空值提示**：传入 `placeholder` 表达清空后的含义（如「不限」）。

@demo InputNumber/States

## 键盘与无障碍

输入框带有 `role="spinbutton"` 及 `aria-valuenow`、`aria-valuemin`、`aria-valuemax` 属性，遵循 [WAI-ARIA Spinbutton](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/) 规范：

| 按键 | 行为 |
|---|---|
| `↑` / `↓` | 增加或减少一个步长 |
| `PageUp` / `PageDown` | 增加或减少十个步长 |
| `Home` / `End` | 跳至下限或上限（仅在设置了对应边界时接管，否则照常移动光标） |
| `Enter` | 确认并校验当前输入 |

两侧的 `−` / `+` 按钮设置了 `tabindex="-1"`，不占用键盘 `Tab` 焦点顺序（键盘用户直接使用方向键调节即可），同时保留了「减少」和「增加」的可访问名称，触屏屏幕阅读器用户依然可以直接点击。

在移动设备上，整数且下限 `≥ 0` 的步进器会自动弹出纯数字键盘（`inputmode="numeric"`），其余情况弹出带小数点的数字键盘（`inputmode="decimal"`）。

## Vue API

<PropsTable of="AkInputNumber" />

## CSS 实现

在模板或纯 HTML 中，使用 `.ak-number` 容器依次包裹减少按钮、输入框与增加按钮即可：

```html
<div class="ak-number">
  <button type="button" tabindex="-1" aria-label="减少">−</button>
  <input value="12" role="spinbutton" aria-valuenow="12">
  <button type="button" tabindex="-1" aria-label="增加">+</button>
</div>
```

<CssClasses :files="['components/form.css']" :blocks="['ak-number']" />
