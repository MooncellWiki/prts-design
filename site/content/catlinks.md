<script setup>
import CssSelectors from "../.vitepress/theme/components/CssSelectors.vue";
</script>

# 分类栏与杂项

`base/catlinks.css` 负责美化页面底部的分类栏 `#catlinks`，同时提供一批 MediaWiki 与百科模板常用的基础工具类，包括页面指示器、横排列表、导航框、信息框和通用浮动类。

## 分类栏

分类栏完全保留 MediaWiki 原生的 `#catlinks` DOM 结构，外观保持轻盈克制：不使用厚重的胶囊标签框，而是将每行排成「标签图标 + 小号标头 + 普通文本链接」。

- 分类链接直接使用全局链接配色，保留已访问褪色反馈。
- 重定向分类以斜体显示。
- 隐藏分类（仅对开启对应偏好的编辑或分类页可见）排在第二行，整体颜色更淡，不喧宾夺主。
- 在[皮肤骨架](/chrome/)布局中，分类栏位于正文容器外侧、紧贴正文下方；当页面使用平铺版式 `.ak-body--flat` 时，分类栏顶部会自动补上一道分隔线。

::: details 实现细节：图标、冒号处理与已访问链接
- **图标来源**：分类前的标签图标采用 Codex 的 `cdxIconTag`，以 CSS Mask 绘制，与皮肤其余 `.ak-icon` 保持同源。
- **隐藏原生冒号**：MediaWiki 会在「分类」与列表之间输出一个来自 `colon-separator` 的裸文本节点「：」。样式通过给容器设置 `font-size: 0` 将其隐藏（即使无 JavaScript 也生效）；加载皮肤脚本后，`tidyCatlinks()` 会进一步移除该冒号节点，并将「隐藏分类」文字包裹为 `span.ak-catlinks__label`。
- **不重写链接颜色**：这里特意不写 `.catlinks li a { color: ... }`，避免选择器权重压过全局 `a:visited`，导致分类链接点击后无法褪色。
:::

```html demo
<div class="catlinks"><div class="mw-normal-catlinks"><a href="#">分类</a>：​<ul><li><a href="#">干员</a></li><li><a href="#">六星干员</a></li><li><a href="#">近卫</a></li><li><a href="#">剑豪</a></li><li><a href="#">龙门近卫局</a></li><li><a href="#" class="mw-redirect">龙门</a></li></ul></div><div class="mw-hidden-catlinks mw-hidden-cats-user-shown">隐藏分类：​<ul><li><a href="#">对原文有修正的页面</a></li></ul></div></div>
```

## 工具类

以下工具类用于兼容 MediaWiki 核心输出与站内通用模板习惯：

| 类名 / 选择器 | 用途说明 |
|---|---|
| `.mw-indicators` | 页面状态指示器（`<indicator>`），显示在页面头右上角 |
| `#contentSub` · `.mw-redirectedfrom` | 标题下方的小号辅助信息，如子页面路径与「重定向自」提示 |
| `#siteSub` · `.printfooter` · `.mw-jump-link` · `.mw-empty-elt` | 默认隐藏的系统辅助节点 |
| `.hlist` | 横向排列的列表，各项之间自动添加 ` · ` 分隔符 |
| `.plainlist` | 去除列表项目符号与左侧缩进 |
| `.navbox` · `.navbox-title` · `.navbox-group` · `.navbox-list` · `.navbox-even` | 底部导航框（如 <code v-pre>{{干员导航}}</code>）：1px 细框、浅底分组列，标题配 4px 青色色条 |
| `.infobox` · `.toccolours` | 信息框与旧式彩色框：统一为 1px 细框搭配浅色底 |
| `.floatleft` · `.floatright` · `.center` · `.clear` · `.clearfix` · `.nowrap` · `.noresize` | 浮动、居中、清除浮动与禁止换行等 MediaWiki 通用工具类 |

```html demo
<div class="hlist"><ul><li><a href="#">干员一览</a></li><li><a href="#">敌人一览</a></li><li><a href="#">道具一览</a></li><li><a href="#">关卡一览</a></li></ul></div>
<table class="navbox" style="width:100%">
<tr><th class="navbox-title" colspan="2">龙门近卫局</th></tr>
<tr><th class="navbox-group" style="width:6em">干员</th><td class="navbox-list hlist"><ul><li><a href="#">陈</a></li><li><a href="#">星熊</a></li><li><a href="#">诗怀雅</a></li><li><a href="#">假日威龙陈</a></li></ul></td></tr>
<tr><th class="navbox-group">相关</th><td class="navbox-list navbox-even hlist"><ul><li><a href="#">龙门</a></li><li><a href="#">炎</a></li></ul></td></tr>
</table>
```

## CSS

<CssSelectors :files="['base/catlinks.css']" />
