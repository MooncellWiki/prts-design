---
title: 单选 Radio
component: radio
---

单选组件用于在一组互斥选项中选出一项。使用 `AkRadioGroup` 通过 `v-model` 绑定当前选中项的 `value`：在内部放置 `AkRadio` 会呈现为一组圆形单选框，放置 `AkRadioButton` 则会连成一排按钮形式的分段控件。

## 单选组

**圆形是单选控件的行业通用语义**，也是整套设计系统中唯一采用圆形的表单控件（选中时为主色实底加中心圆点）。它的视觉规范与原生 `<input type="radio">` 保持一致（详见[原生表单元素](/content/forms)）。`AkRadioGroup` 会自动为内部选项分配相同的 `name`，由浏览器原生提供方向键切换与选中功能。设置 `vertical` 可改为纵向排列，`size="sm"` 会缩小为 16px。

@demo Radio/Basic

如果不使用分组容器，`AkRadio` 也可以像原生单选框一样单独使用：为多个 `<AkRadio v-model="picked" value="…">` 绑定同一个状态变量，并指定相同的 `name` 属性即可。

## 单选按钮组

`AkRadioButton` 会渲染为 `.ak-btn-group` 内的 `.ak-btn`，选中项带有 `.is-active`（主色实底）。适合视图切换（列表 / 网格 / 表格）、排序方式等**选择后立即生效**的单选场景。其属性约定与[按钮 Button](/components/button/)一致：传入 `icon` 可显示图标，不写文字时会渲染为方形图标按钮，此时必须填写 `label` 作为无障碍名称；`size` 统一写在 `AkRadioGroup` 上（高度为 30px / 36px / 44px）。

::: tip 与普通按钮组的区别
单选按钮组虽然在外观上与[按钮组](/components/button/)相同，但语义完全不同：按钮组是一排各自独立的动作按钮，而单选按钮组共同代表一个单选值。此外，干员精英阶段切换有专门的阶段选择器组件，请勿使用单选按钮组替代。
:::

@demo Radio/Buttons

## 键盘操作

交互行为遵循 [WAI-ARIA Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) 规范：

| 键 | 行为 |
|---|---|
| `Tab` | 进入组时聚焦到已选项（无已选项时聚焦第一个可用项），再次按下离开整组 |
| `→` / `↓` | 移动到下一项并选中（自动跳过禁用项，到达末尾后循环回第一项） |
| `←` / `↑` | 移动到上一项并选中 |
| `Space` | 选中当前聚焦项 |

普通圆形单选由浏览器对同名 `<input type="radio">` 原生实现上述行为；单选按钮组则由 `AkRadioGroup` 负责补齐，输出 `role="radiogroup"` 与每项的 `role="radio"`、`aria-checked`，并通过 roving tabindex 保证只有当前选中项处于 `tabindex="0"`。

## Vue API

### AkRadioGroup

<PropsTable of="AkRadioGroup" />

### AkRadio

<PropsTable of="AkRadio" />

### AkRadioButton

<PropsTable of="AkRadioButton" />

## CSS 实现

纯 HTML 中可以直接使用原生单选框搭配 `.ak-check-group` / `.ak-check`，或使用 `.ak-btn-group` 搭配 `.ak-btn` 构建单选按钮组：

```html
<div class="ak-check-group" role="radiogroup" aria-label="部署位置">
  <label class="ak-check"><input type="radio" name="pos" checked>近战位</label>
  <label class="ak-check"><input type="radio" name="pos">远程位</label>
</div>
<div class="ak-btn-group" role="radiogroup" aria-label="视图">
  <button type="button" class="ak-btn" role="radio" aria-checked="false" tabindex="-1">列表</button>
  <button type="button" class="ak-btn is-active" role="radio" aria-checked="true" tabindex="0">网格</button>
</div>
```

单选按钮组使用的 `.ak-btn-group` 与 `.ak-btn.is-active` 定义在 `components/button.css` 中。纯 CSS 实现仅负责外观样式，按钮组形态的方向键切换需要配合 Vue 组件或皮肤脚本实现。

<CssClasses :files="['components/form.css', 'components/button.css']" :blocks="['ak-check', 'ak-check-group', 'ak-btn-group']" />
