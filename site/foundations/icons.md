# 图标

PRTS Design 中的图标分为两类：

- **界面线稿图标**（24×24 网格，颜色跟随文字 `currentColor`）：用于页眉、菜单、按钮和操作提示。
- **游戏素材图标**（职业、分支、精英化、潜能、专精、势力等）：沿用游戏解包原图，白色线稿类在浅色主题下通过 `.ak-glyph` 自动反色。

点击下方任意图标可复制图标名称；如果要在纯 HTML 页面中使用，可先将顶部切换为「内联 SVG」再点击复制整段 `<svg>` 代码。

<IconGrid />

## 使用界面线稿图标

不同运行环境的引用方式如下：

- **在 Vue 中**：使用 `<AkIcon>` 组件（内联渲染 SVG，不依赖页面 Sprite）：

  ```vue
  <AkIcon name="search" :size="18" />          <!-- 纯装饰图标，自动添加 aria-hidden -->
  <AkIcon name="warn" label="注意" />           <!-- 表达具体含义时必须传 label -->
  <AkButton icon="more" label="更多" />         <!-- 仅含图标的按钮必须传 label -->
  ```

- **在 prts.wiki 模板中**：皮肤已在页面顶部内联了 SVG Sprite，直接引用 `#i-<名称>` 即可：

  ```html
  <svg class="ak-icon" aria-hidden="true"><use href="#i-search"/></svg>
  ```

- **在纯 HTML 页面中**：直接粘贴从上方网格复制的内联 `<svg class="ak-icon">…</svg>` 代码。

图标标准尺寸为 `14 / 18 / 24 / 32 / 48px`（对应 `--ak-icon-*` 变量）。

::: details 维护说明：新增图标与多端同步
界面线稿图标统一采用 24×24 画布、2px 描边（其中 `menu` 双右箭头改自 CC BY 4.0 授权的 Lets Icons `expand-right-double`，其余为自绘）。

图标路径同时维护在预览骨架 `preview/_src/skeleton.html`、皮肤模板 `skin/templates/skin.mustache` 以及 Vue 图标表 `packages/vue/src/icons.ts` 三处。新增或修改图标后，请运行 `node scripts/sprite-sync.ts` 校验三处一致。
:::

## 游戏图标

职业、分支、精英化、潜能、专精、稀有度星与势力徽标均直接使用游戏原图：

- **白色线稿类**（职业、分支、精英化、势力）：添加 [`.ak-glyph`](/foundations/decoration#白色线稿图标)（或使用已内置反色的对应方舟组件），只需维护一套图片即可同时适配深浅主题。
- **彩色素材类**（潜能、专精、道具、头像）：保持原色，不加反色滤镜。
- **素材路径来源**：
  - **prts.wiki 线上模板**：使用站点 `File:` 命名空间里的现网文件（通过 <code v-pre>{{filepath:}}</code> 获取地址）。
  - **Vue 组件**：不内置任何游戏素材，所有图片 URL 由调用方通过 props 传入（线上通常指向 `media.prts.wiki`）。
  - **仓库示例**：样例页所需的示范图片存放在 `preview/assets/` 下。
