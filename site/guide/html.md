# 在纯 HTML 中使用

如果你在写静态页面、后端渲染模板，或者只是想在 CodePen 里快速试用，不需要安装打包器或 Vue——只需引入一张 CSS 样式表，再按照组件文档「HTML」页签里的结构编写标签和类名即可。

## 引入样式表

### 方式一：通过 CDN 直接引入

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/dist/prts-design.min.css">
```

- `dist/prts-design.min.css` 是打包好的单文件版本（约 120 KB，gzip 后约 22 KB）；同目录下还有未压缩的 `prts-design.css`，保留了各文件头注释，方便排查样式来源。
- 也可以使用 unpkg：`https://unpkg.com/@mooncellwiki/prts-design-css@0.1/dist/prts-design.min.css`。
- **建议锁定次版本号**：当前处于 `0.x` 阶段，请使用 `@0.1` 或完整版本号，避免使用 `@latest`。
- 若站点主要面向国内用户，建议将 CSS 文件自托管到自己的服务器或国内 CDN。

### 方式二：通过 npm 安装

```sh
pnpm add @mooncellwiki/prts-design-css
```

- **使用打包器（Vite / webpack 等）**：直接在入口导入 `import "@mooncellwiki/prts-design-css"`。
- **不使用打包器（自托管）**：将 `node_modules/@mooncellwiki/prts-design-css/dist/prts-design.min.css` 复制到静态资源目录并通过 `<link>` 引入。

以上方式包含完全相同的内容（即 `standalone.css`）：设计变量、样式作用域、通用组件、方舟组件、工具类以及高对比度强制色适配。

## 最小起步示例

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>PRTS Design</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/dist/prts-design.min.css">
  <style>
    body { margin: 0; background: var(--ak-bg-canvas); }
  </style>
</head>
<body class="ak-scope">
  <main class="ak-flex ak-flex-col ak-gap-4" style="max-width: 720px; margin: 0 auto; padding: 32px 16px;">
    <div class="ak-heading ak-heading--underline">
      <h2 class="ak-heading__title">作战记录</h2>
      <span class="ak-heading__en" lang="en">OPERATION LOG</span>
    </div>
    <div class="ak-flex ak-wrap ak-items-center ak-gap-2">
      <button type="button" class="ak-btn ak-btn--primary">开始行动</button>
      <button type="button" class="ak-btn">编辑编队</button>
      <span class="ak-tag ak-tag--accent">近卫</span>
      <span class="ak-tag ak-tag--new">NEW</span>
    </div>
  </main>
</body>
</html>
```

上手时记住三件事：

1. **加上 `class="ak-scope"`**：组件的字体、字号、行高和文字颜色都定义在这个作用域类上。整页使用时可以直接加在 `<body>` 上；如果只是嵌入已有网站的一小块区域，只加在那块区域的根容器上即可，不会影响页面其他部分。详见[作用域](/components/scope)。
2. **手动设置页面背景色**：独立版 CSS 不改动全局的 `html` 和 `body` 样式，请在页面样式里加上 `background: var(--ak-bg-canvas)`，这样背景就会随明暗主题自动切换。
3. **照抄「HTML」页签**：每个组件文档的示例下方都有「HTML」页签，里面就是组件标准 DOM 结构，按该结构编写即可获得一致外观。

上面 `<main>` 中的代码渲染效果如下（可点击页面右上角的外观按钮切换深浅主题查看）：

```html demo bare
<div class="ak-flex ak-flex-col ak-gap-4">
  <div class="ak-heading ak-heading--underline">
    <h2 class="ak-heading__title">作战记录</h2>
    <span class="ak-heading__en" lang="en">OPERATION LOG</span>
  </div>
  <div class="ak-flex ak-wrap ak-items-center ak-gap-2">
    <button type="button" class="ak-btn ak-btn--primary">开始行动</button>
    <button type="button" class="ak-btn">编辑编队</button>
    <span class="ak-tag ak-tag--accent">近卫</span>
    <span class="ak-tag ak-tag--new">NEW</span>
  </div>
</div>
```

## 切换明暗主题

通过 `data-theme` 属性控制主题：

| 写法 | 效果 |
|---|---|
| 不设置属性 | 自动跟随系统深浅色（`prefers-color-scheme`） |
| `<html data-theme="dark">` | 固定使用终端模式（深色） |
| `<html data-theme="light">` | 固定使用档案模式（浅色） |
| `<div class="ak-scope" data-theme="dark">` | 仅该区域固定为深色（自带深色画布底），不影响页面其余部分 |

如果要制作主题切换按钮，建议在 `<head>` 加载样式表之前读取本地存储，避免首屏闪烁：

```html
<script>
  const saved = localStorage.getItem("ak-theme");
  if (saved) document.documentElement.dataset.theme = saved;

  /** theme 可选值：'dark' | 'light' | 'os'（跟随系统） */
  function setTheme(theme) {
    if (theme === "os") {
      delete document.documentElement.dataset.theme;
      localStorage.removeItem("ak-theme");
    } else {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("ak-theme", theme);
    }
  }
</script>
```

样式表会自动在根元素上声明 `color-scheme`，浏览器原生滚动条和控件也会同步适配。完整配色变量见[色彩](/foundations/color)。

## 字体

独立版 CSS **不包含字体文件**。不额外引入字体也能正常显示，中文会自然回退到系统的苹方或微软雅黑。

如果你希望英文标题与数字更接近 Arknights 皮肤效果，可以加载回退链中的开源字体（`font-family` 需与变量定义一致）：

| CSS 变量 | 用途 | 推荐开源字体 |
|---|---|---|
| `--ak-font-display` | 大写展示标题、英文副标题 | `"Oswald"` |
| `--ak-font-label` | 面板数值、小号标签 | `"Chakra Petch"` |
| `--ak-font-mono` | 代码、键帽 | 直接使用系统等宽字体，无需加载 |
| `--ak-font-body` | 中文正文 | 系统默认中文字体即可；如需跨平台一致可引入 `"Noto Sans SC"` |

Google Fonts 引入示例（国内访问不稳定时建议自托管或更换镜像）：

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400..700&family=Chakra+Petch:wght@400;600;700&display=swap">
```

如果你想使用其他字体，只需在引入样式表之后覆写对应变量即可，例如 `:root { --ak-font-display: "Your Font", sans-serif; }`。

## 图标

- **界面线稿图标**：使用内联 SVG。打开[图标](/foundations/icons)页，将「点击复制」切换为「内联 SVG」，点击图标即可复制完整的 `<svg class="ak-icon">…</svg>` 代码。
- **颜色与尺寸**：图标颜色默认继承文字颜色（`currentColor`）。放在按钮、消息等组件内部时尺寸会自动适配；单独使用时自行设置 `width` 和 `height`。
- **无障碍标注**：如果图标旁没有文字说明且图标本身表达含义，请将 `aria-hidden="true"` 改为 `role="img" aria-label="说明文字"`。
- **游戏素材图标**：职业、精英化、道具等游戏图片不随 CSS 包提供，需要自行提供图片地址。白色线稿类游戏图标请加上 `.ak-glyph`，以便在浅色主题下自动反色。详见[方舟装饰元素](/foundations/decoration#白色线稿图标)。

## 带交互的组件

纯 CSS 只负责外观，组件的展开、切换等状态需要依赖原生 HTML 能力或少量脚本来驱动：

| 组件 | 样式识别的状态 | 纯 HTML 推荐做法 |
|---|---|---|
| [折叠面板](/components/accordion) | `<details class="ak-details">` 的 `[open]` 属性 | 使用原生 `<details>`，无需脚本 |
| [文字提示](/components/tooltip) | `[data-ak-tip]` 的悬停与聚焦状态 | 直接写 `data-ak-tip="提示文字"`，无需脚本 |
| [下拉菜单](/components/dropdown) | `.ak-dropdown > details[open]` 或 `.ak-dropdown.is-open` | 用 `<details>` 包裹即可展开；键盘方向键需自行补充 |
| [对话框](/components/dialog) | `<dialog class="ak-dialog">` 的 `[open]`，抽屉为 `.ak-drawer.is-open` | 调用原生 `dialog.showModal()` / `dialog.close()` |
| [标签页](/components/tabs) | `.ak-tab.is-active`、`aria-selected="true"` 与 `.ak-tabpanel[hidden]` | 见下方脚本示例 |
| [轻提示](/components/toast) | 由脚本动态创建和移除节点 | 自行编写或使用 Vue 版 |

标签页的完整 HTML 结构与切换脚本示例（支持鼠标点击及 `←`、`→`、`Home`、`End` 键盘导航）：

```html
<div class="ak-tabs" role="tablist">
  <button type="button" role="tab" class="ak-tab is-active" aria-selected="true" aria-controls="p-skill" id="t-skill">技能</button>
  <button type="button" role="tab" class="ak-tab" aria-selected="false" aria-controls="p-talent" id="t-talent" tabindex="-1">天赋</button>
</div>
<div class="ak-tabpanel" role="tabpanel" id="p-skill" aria-labelledby="t-skill">赤霄·拔刀</div>
<div class="ak-tabpanel" role="tabpanel" id="p-talent" aria-labelledby="t-talent" hidden>锋刃</div>

<script>
  for (const list of document.querySelectorAll('.ak-tabs[role="tablist"]')) {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      for (const t of tabs) {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      }
    };
    list.addEventListener("click", (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) select(tab);
    });
    list.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      const tab = tabs[(to + tabs.length) % tabs.length];
      select(tab);
      tab.focus();
    });
  }
</script>
```

如果页面包含较多表单联动、弹窗或复杂筛选，建议直接使用 [Vue 3 组件库](/guide/vue)，所有交互与无障碍细节都已封装完毕。

## 按需引入单个组件

如果只需要少数几个组件且非常在意体积，可以按文件分别引入 `src/` 下的样式，但**必须保持与 `standalone.css` 相同的先后顺序**：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/src/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/src/scope.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/src/components/button.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/src/components/tag.css">
```

- `tokens.css` 和 `scope.css` 必须最先引入；组件之间的相对顺序请参考 `src/components/index.css`。
- 方舟专属组件（`src/arknights/`）还依赖装饰样式 `src/decor/`，公共动画定义在 `src/components/keyframes.css`。
- 多数情况下，直接引入单文件压缩版（gzip 仅约 22 KB）会比拆分多个 HTTP 请求更省心高效。

## 独立版不包含的内容

| 内容 | 说明 |
|---|---|
| 字体文件 | 见上文[字体](#字体)一节 |
| 游戏图片素材 | 裸道具图标（`.ak-item--bare`）所需的稀有度底框默认为空，如需使用可在 `:root` 中覆写 `--ak-item-bg-1` 至 `--ak-item-bg-6` |
| MediaWiki 正文排版（`base/`） | 针对 MediaWiki 页面编写的 `h2`、`p`、`table` 等全局规则，不在独立版中 |
| 皮肤骨架（`chrome/`） | Arknights 皮肤的页眉、侧栏、目录与页脚样式 |

## 与已有网站样式共存

PRTS Design 的类名统一以 `ak-` 开头、变量以 `--ak-` 开头，不修改 `html`、`body` 或全局原生元素样式，通常不会与已有站点发生冲突。

唯一需要注意的是两类特殊别名：游戏富文本的 `.ba-*` / `.tu-imp` 类会设置文字颜色与字重；`[data-rarity]` 与 `[data-prof]` 属性仅在元素自身定义 `--ak-*` 局部变量。

当把整张卡片作为链接（如 `<a class="ak-card">`）时，请在最外层加上 `ak-not-prose`，避免宿主站点的全局 `a` 标签样式覆盖卡片文字颜色。详见[作用域](/components/scope)。
