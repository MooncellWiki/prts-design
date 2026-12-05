<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 表单控件

`base/forms.css` 为百科中的各类表单提供统一的视觉与交互基础。无论是在小工具与模板里直接编写的原生 HTML 表单元素，还是编辑页和特殊页面的 MediaWiki 核心界面控件，都会自动适配明暗双主题。

站内表单元素按来源分为三类，各自的分工如下：

| 来源 | 常见场景 | 样式负责方 |
|---|---|---|
| **原生表单元素**：未添加类名的 `<input>`、`<select>`、`<textarea>`、`<button>` | 干员页属性计算器（`Widget:PropertyCalc`）、公招与材料计算器、筛选栏、编辑工具字符按钮 | **皮肤自动美化**（本页介绍） |
| **设计系统表单组件**：`.ak-input`、`.ak-select`、`.ak-check`、`.ak-switch` 等 | 模板或 TemplateStyles 中显式调用 | 对应组件样式，与原生元素保持一致的尺寸与配色，并额外提供尺寸变体、开关与校验提示（见[输入框](/components/input)、[下拉选择](/components/select)、[复选框](/components/checkbox)、[单选框](/components/radio)、[开关](/components/switch)、[表单字段](/components/field)） |
| **MediaWiki 核心界面**：Codex `.cdx-*`、OOUI `.oo-ui-*`、`.mw-ui-*` | 编辑页、参数设置、特殊页面、Echo 通知 | 颜色通过[MediaWiki / Codex 颜色桥接](/foundations/color#mediawiki-codex-颜色桥接)跟随主题；尺寸不做改动，以维持核心组件内部布局自洽 |

对于原生表单元素，最省心的用法就是**直接写标准 HTML，不加多余样式**。皮肤中针对原生控件的规则全部包裹在 `:where()` 中（选择器权重为 0），因此 `.ak-input`、Codex、OOUI 或模板自定义类都可以轻松覆盖默认样式，不会发生权重冲突。

## 原生表单元素

### 尺寸、边框与排版

- **三档高度刻度**：表单控件与 `.ak-btn`、`.ak-input` 共用 **30px / 36px / 44px**（`--sm` / 默认 / `--lg`）刻度。原生元素默认高 **36px**，与组件按钮混排时天然齐平；放在表格单元格内时会自动收窄为 **30px**，详见[表格内的表单元素](#表格内的表单元素)。
- **确定的高度计算**：统一采用 `box-sizing: border-box`、`min-height` 定高且上下内边距为 0，单行文字由浏览器在盒内垂直居中，确保行高 1.7 的正文与行高 1.5 的表格中，输入框高度完全一致。
- **圆角与边框**：文本输入类元素采用 2px 微圆角（`--ak-radius-sm`，设计系统中极少数允许的圆角），按钮保持严格直角；边框统一为 1px `--ak-border-strong`，不添加投影或辉光。
- **内边距与字号**：单行输入左右内边距为 `0 10px`（表格内为 `0 8px`）；`textarea` 内边距为 `8px 10px`、最小高度 72px，仅允许垂直拖拽缩放。字号统一为 14px，对应 `--ak-fs-sm`，采用正文字体、常规字重与 1.5 行高，即使放在 `th` 表头内也不会加粗；数字输入启用 `tabular-nums`，数值变动时不左右晃动。
- **移动端防页面缩放**：在窄屏设备（`≤ 639px`）上，文本类输入框字号自动提升至 16px，避免 iOS Safari 聚焦输入框时强制放大整个页面且不自动缩回。
- **保留自然宽度**：默认不强制铺满容器，保留浏览器按 `size` 属性计算的自然宽度（约 20 字符），仅通过 `max-width: 100%` 防止溢出，方便在同一行并排放置输入框与按钮。需要占满整宽时直接写 `width: 100%`（无需再做 `calc()` 扣减）；需要定窄宽时可写 `size="4"` 或 `style="width: 5em"`。
- **覆盖所有文本输入类型**：样式使用排除法匹配文本框，未指定 `type` 的 `<input>` 以及日期、时间、电话或未知类型都会套用统一的文本框外观，消除浏览器默认的立体内凹边框。

### 交互与状态

所有状态配色均取自语义 CSS 变量，自动适配深浅两套主题：

| 状态 | 视觉表现与说明 |
|---|---|
| 默认 | `--ak-bg-surface` 背景、`--ak-fg` 文字、`--ak-border-strong` 边框 |
| 占位符 | `--ak-fg-subtle` 文字（并将 Firefox 默认的半透明 `opacity` 重置为 1）；仅作提示，不用于承载必填等关键信息 |
| 悬停 | 输入框没有悬停态；按钮在悬停时显示浅底色 |
| 焦点 | `--ak-accent` 边框叠加 `--ak-shadow-accent` 3px 淡青光环（与 `.ak-input` 一致）。文本框在 `:focus` 时触发（鼠标点击也会高亮）；勾选框与单选框仅在键盘 `:focus-visible` 时触发；滑杆保留全局的 2px `:focus-visible` 描边 |
| 只读 `[readonly]` | 下沉底色 `--ak-bg-inset`，边框不变，文字仍可选中复制。计算器中「仅展示结果、不可编辑」的格子应使用 `readonly`，**不要用 `disabled` 代替** |
| 禁用 `:disabled` | `--ak-bg-surface-3` 背景、`--ak-fg-disabled` 文字（同步设置 `-webkit-text-fill-color` 适配 Safari）、`--ak-border` 边框，指针显示 `not-allowed` |
| 校验失败 | 边框变为 `--ak-danger`，聚焦光环变为 `--ak-danger-bg`。仅在 `:user-invalid`（用户修改过内容后）或显式标记 `aria-invalid="true"` 时生效，避免打开页面时未填写的必填项立即全红。设计系统组件另提供 `.is-invalid` / `.is-valid` 与 `.ak-help--error`，详见[表单字段](/components/field) |

### 各类型控件外观

| 控件类型 | 样式做法 |
|---|---|
| 勾选框与单选框 | 通过 `appearance: none` 自绘，原生元素与 `.ak-check` 外观完全一致（`.ak-check` 仅负责控件与标签文字的排布）。尺寸 18px、2px `--ak-border-strong` 边框，`vertical-align: middle` 与行内文字中线对齐。勾选框为直角，选中后为主色实底加对比色对勾，`:indeterminate` 显示横杠；**单选框为圆形**（通用单选视觉信号，也是表单控件中唯一的圆形），选中为主色实底加圆点。内部图形按百分比绘制，调整宽高可整体缩放（例如表头内的 16px 开关）。同时保留 `accent-color` 作为老旧 WebView 的降级兜底。 |
| 下拉选择 `<select>` | 使用 `appearance: none` 隐藏各浏览器样式不一的原生箭头，统一绘制自定义箭头 `--ak-select-arrow`（与 `.ak-select` 及下拉按钮成套，颜色随 `--ak-fg-muted` 变化），右侧留 30px 内边距（表格内为 26px）。多选列表 `select[multiple]` 不绘制箭头，上下保留 4px 内边距。 |
| 数字输入 `type="number"` | 启用 `tabular-nums`，保留浏览器原生上下步进器（Chrome 在悬停或聚焦时显示，Firefox 常显）。如需常显的 `−` / `+` 按钮，请使用[数字输入](/components/input-number) `.ak-number`。 |
| 滑杆 `type="range"` | 保留原生滑杆，应用 `accent-color` 主色；如需方形滑块外观，请使用[滑杆](/components/slider) `.ak-slider`。 |
| 按钮 `<button>` 与 `button`/`submit`/`reset` 类型 `<input>` | 沿用 `.ak-btn` 默认外观（36px 高、直角、1px 边框、悬停浅底）。不强制设置 `min-height`，避免撑高自带定尺寸类名的按钮。 |

```html demo
<div class="ak-flex ak-gap-3 ak-wrap ak-items-center">
  <input type="text" placeholder="干员名 / 代号" size="14">
  <input type="number" value="90" min="1" max="90" style="width:6em">
  <select><option>近卫</option><option>先锋</option><option>狙击</option></select>
  <button type="button">搜索</button>
</div>
<div class="ak-flex ak-gap-3 ak-wrap ak-items-center ak-mt-3">
  <label><input type="checkbox" checked> 可公招</label>
  <label><input type="checkbox"> 限定</label>
  <label><input type="radio" name="demo-r1" checked> 精英二</label>
  <label><input type="radio" name="demo-r1"> 精英一</label>
  <input type="range" min="1" max="90" value="60">
</div>
<div class="ak-flex ak-gap-3 ak-wrap ak-items-center ak-mt-3">
  <input type="text" value="只读" readonly size="6">
  <input type="text" value="禁用" disabled size="6">
  <input type="text" value="???" aria-invalid="true" size="6">
  <button type="button" disabled>禁用按钮</button>
</div>
<textarea class="ak-mt-3" placeholder="备注…" style="width:100%"></textarea>
```

## 表格内的表单元素

普通 `wikitable` 的单行高度约为 35px，如果直接放入 36px 的控件会把整行撑到约 50px。因此，**放在表格单元格内的原生表单元素（包括 `<button>`）会自动切换为 30px 紧凑高度**，字号随之跟随表格设置。这样既能清晰看出输入区域，又不会让表格显得臃肿；如果确实需要标准 36px 高度，显式添加 `.ak-input` 类即可。

文本类输入框的文字对齐方式会自动继承所在单元格（`text-align: inherit`）：在居中对齐的计算器表格里，输入数字会和计算结果一样居中；在右对齐的 `td.num` 数值列里，输入框也会自动右对齐。`<select>` 保持默认左对齐，同一单元格内的「输入框 + 按钮」也能自然并排显示。

```html demo
<div class="ak-flex-col ak-gap-4">
<table class="wikitable ak-mb-0" style="width:100%;text-align:center">
<tr><th colspan="4">属性计算器</th></tr>
<tr><th><label for="demo-elite">精英等级</label></th><th><label for="demo-level">等级</label></th><th><label for="demo-trust">信赖</label></th><th><label for="demo-potential">潜能</label></th></tr>
<tr><td><input id="demo-elite" type="number" value="2" min="0" max="2" style="width:100%"></td><td><input id="demo-level" type="number" value="90" min="1" max="90" style="width:100%"></td><td><input id="demo-trust" type="number" value="100" min="0" max="100" style="width:100%"></td><td><input id="demo-potential" type="number" value="1" min="1" max="6" style="width:100%"></td></tr>
<tr><th>生命上限</th><th>攻击</th><th>防御</th><th>法术抗性</th></tr>
<tr><td>2880</td><td>660</td><td>402</td><td>0</td></tr>
</table>
<table class="wikitable ak-mb-0" style="width:100%">
<tr><th style="width:22%">筛选</th><td><input type="text" placeholder="干员名 / 代号" size="12"> <button type="button">搜索</button></td></tr>
<tr><th>职业</th><td><select><option>全部</option><option>近卫</option><option>先锋</option></select> <label><input type="checkbox" checked> 限定</label> <label><input type="radio" name="demo-r" checked> 精二</label> <label><input type="radio" name="demo-r"> 满级</label></td></tr>
<tr><th>数值列</th><td class="num"><input type="number" value="2880" min="0" style="width:8em"> <input type="number" value="660" readonly style="width:6em"></td></tr>
<tr><th>状态</th><td><input type="text" value="disabled" disabled size="9"> <input type="text" value="???" aria-invalid="true" size="6"> <input type="date"></td></tr>
</table>
</div>
```

### 给小工具与模板作者的建议

- **减少内联样式**：直接写原生 `<input>`、`<select>` 或 `<button>` 即可，高度、对齐、边框与明暗主题都会自动匹配。如需占满单元格宽度，直接写 `width: 100%`（已是 `border-box`，不必再用 `calc()` 扣减内边距）。旧皮肤专用的样式补丁（如 `.skin-minerva #calc input { border: ... }`）可以直接清理，只保留布局相关的宽度定义。
- **做好无障碍标签关联**：用表头作标签时推荐写为 `<th><label for="elite">精英等级</label></th>` 搭配 `<td><input id="elite">`（`Widget:PropertyCalc` 已采用此写法），点击表头就能聚焦输入框，屏幕阅读器也能准确朗读；不便放置 `<label>` 时，请补充 `aria-label`。
- **区分只读与禁用**：仅用于展示计算结果的格子，请直接输出纯文本或使用 `readonly` 输入框，不要使用 `disabled`。
- **复杂组合使用设计系统组件**：要在同一行拼接「前缀 / 输入框 / 按钮」时使用[输入组](/components/input) `.ak-input-group`；需要完整标签、说明与错误文案时使用[表单字段](/components/field) `.ak-field`；需要显式加减按钮时使用[数字输入](/components/input-number) `.ak-number`。
- **移动端适配**：手机端（`≤ 639px`）下 `wikitable` 会转为横向滚动。按 `size` 定宽的控件会保持原宽，而设置 `width: 100%` 的控件会随列宽自然缩放。

## 核心按钮与编辑器

- **核心按钮配色**：`.mw-ui-button` 与 `.cdx-button` 的默认背景已统一回调至皮肤按钮配色，避免核心默认的 `--ak-bg-surface-2` 与同色面板背景融为一体（例如页面历史中的「对比选择的版本」按钮）。`progressive` 类使用主色实底，`destructive` 类使用危险色实底。
- **OOUI 与源码编辑器**：OOUI 的窗口、面板和弹层，以及 WikiEditor 工具栏与 CodeMirror 均仅做颜色适配以支持明暗双主题。源码编辑框 `#wpTextbox1` 单独设置为等宽字体并占满宽度，不影响同表单中的编辑摘要框与版权声明。

```html demo
<div class="ak-flex ak-gap-3 ak-wrap ak-items-center">
  <button type="button" class="cdx-button">预览</button>
  <button type="button" class="cdx-button cdx-button--action-progressive cdx-button--weight-primary">保存更改</button>
  <button type="button" class="mw-ui-button mw-ui-progressive">提交</button>
  <button type="button" class="mw-ui-button mw-ui-destructive">删除</button>
</div>
```

## CSS

<CssSelectors :files="['base/forms.css']" />
