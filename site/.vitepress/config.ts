/**
 * PRTS Design 文档站（VitePress）：
 *   pnpm dev:docs      本地预览
 *   pnpm build:docs    构建到 site/.vitepress/dist（scripts/build-site.sh 再合并 /storybook/）
 * 组件示例在独立 iframe 中加载完整样式（见 theme/components/Demo.vue），与文档站自身样式隔离。
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfigWithTheme, type DefaultTheme } from "vitepress";

import { demoPlugin } from "./plugins/demo";
import { akdsMeta } from "./plugins/meta";
import { CATEGORY_LABEL, CATEGORY_ORDER, components, GROUP_LABEL, REPO, type ComponentCategory, type ComponentEntry } from "./registry";

const site = resolve(import.meta.dirname, "..");
const base = process.env.PRTS_DESIGN_BASE ?? "/";

/** 组件页路径：<group>/<id>.md 或 <group>/<id>/index.md（带子页签时使用目录） */
const componentLink = (c: ComponentEntry) => (existsSync(resolve(site, c.group, c.id, "index.md")) ? `/${c.group}/${c.id}/` : `/${c.group}/${c.id}`);

/** 自动扫描每个组件目录里存在哪些子页签（概览 / 指南 / 可访问性） */
const TABS = ["index", "guidelines", "accessibility"];
const akdsTabs = Object.fromEntries(components.map(c => [c.id, TABS.filter(t => existsSync(resolve(site, c.group, c.id, `${t}.md`)))]));

const categoryItems = (cat: ComponentCategory): DefaultTheme.SidebarItem[] =>
  components
    .filter(c => c.category === cat)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(c => ({ text: `${c.zh} ${c.name}`, link: componentLink(c) }));

const groupedComponents = (g: ComponentEntry["group"]): DefaultTheme.SidebarItem[] =>
  CATEGORY_ORDER[g].map(cat => ({
    text: CATEGORY_LABEL[cat],
    collapsed: false,
    items: categoryItems(cat),
  }));

const skinSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: "MediaWiki 内容样式",
    collapsed: false,
    items: [
      { text: "概述", link: "/content/" },
      { text: "正文排版", link: "/content/typography" },
      { text: "表格", link: "/content/tables" },
      { text: "图片与图库", link: "/content/media" },
      { text: "目录、折叠与引用", link: "/content/toc" },
      { text: "消息框", link: "/content/notices" },
      { text: "TabberNeue 标签页", link: "/content/tabber" },
      { text: "分类栏与杂项", link: "/content/catlinks" },
      { text: "表单控件", link: "/content/forms" },
      { text: "特殊页面", link: "/content/special-pages" },
    ],
  },
  {
    text: "皮肤骨架",
    collapsed: false,
    items: [
      { text: "概述", link: "/chrome/" },
      { text: "页眉", link: "/chrome/header" },
      { text: "头图与活动主题", link: "/chrome/theming" },
      { text: "侧栏导航", link: "/chrome/sidebar" },
      { text: "页面头", link: "/chrome/page-header" },
      { text: "文章目录", link: "/chrome/toc" },
      { text: "阅读设置", link: "/chrome/prefs" },
      { text: "页脚", link: "/chrome/footer" },
      { text: "搜索面板", link: "/chrome/search" },
      { text: "响应式布局", link: "/chrome/responsive" },
    ],
  },
];

const componentSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: GROUP_LABEL.components,
    items: [{ text: "组件总览", link: "/components/" }, ...groupedComponents("components")],
  },
  {
    text: GROUP_LABEL.arknights,
    items: groupedComponents("arknights"),
  },
];

const sidebar: DefaultTheme.Sidebar = {
  "/guide/": [
    {
      text: "快速开始",
      items: [
        { text: "认识 PRTS Design", link: "/guide/" },
        { text: "在纯 HTML 中使用", link: "/guide/html" },
        { text: "在 Vue / 小工具中使用", link: "/guide/vue" },
        { text: "在 Wiki 模板中使用", link: "/guide/templates" },
      ],
    },
    {
      text: "MediaWiki 皮肤部署与维护",
      items: [
        { text: "皮肤接入总览", link: "/guide/mediawiki" },
        { text: "资源模块与加载顺序", link: "/guide/resourceloader" },
        { text: "页面骨架结构", link: "/guide/skin-template" },
        { text: "分阶段迁移与上线", link: "/guide/rollout" },
      ],
    },
    {
      text: "参与贡献",
      items: [{ text: "贡献组件与开发规范", link: "/guide/contributing" }],
    },
  ],
  "/foundations/": [
    {
      text: "设计基础",
      items: [
        { text: "设计理念", link: "/foundations/principles" },
        { text: "色彩", link: "/foundations/color" },
        { text: "字体与排版", link: "/foundations/typography" },
        { text: "尺寸、动效与层级", link: "/foundations/size" },
        { text: "方舟装饰元素", link: "/foundations/decoration" },
        { text: "图标", link: "/foundations/icons" },
        { text: "无障碍规范", link: "/foundations/accessibility" },
      ],
    },
  ],
  "/content/": skinSidebar,
  "/chrome/": skinSidebar,
  "/components/": componentSidebar,
  "/arknights/": componentSidebar,
  "/patterns/": [
    {
      text: "整页样例",
      items: [
        { text: "概述", link: "/patterns/" },
        { text: "首页", link: "/patterns/home" },
        { text: "干员页（陈）", link: "/patterns/operator" },
        { text: "干员一览", link: "/patterns/operators" },
        { text: "敌人一览", link: "/patterns/enemies" },
        { text: "道具一览", link: "/patterns/items" },
        { text: "道具页（干员需求）", link: "/patterns/item-demand" },
        { text: "后勤技能一览", link: "/patterns/riic" },
        { text: "配音一览", link: "/patterns/cv-list" },
        { text: "公招计算器", link: "/patterns/recruit" },
        { text: "签名生成", link: "/patterns/ark-sign" },
        { text: "剧情页（剧情导航）", link: "/patterns/story" },
        { text: "资源库（ak-asset-storage）", link: "/patterns/asset-storage" },
      ],
    },
  ],
};

export default defineConfigWithTheme<DefaultTheme.Config & { akdsTabs: Record<string, string[]> }>({
  lang: "zh-CN",
  title: "PRTS Design",
  titleTemplate: ":title · PRTS Design 明日方舟网页设计系统",
  description: "PRTS Design · 明日方舟风格网页设计系统，提供设计变量、纯 CSS 样式与 Vue 3 组件",
  base,
  srcDir: ".",
  srcExclude: ["public/**"], // public/preview、public/src 链接仓库目录，排除其中的 NOTICE.md
  assetsDir: "_vp", // 站点根目录 assets/ 留给预览素材
  cleanUrls: true,
  lastUpdated: false,
  appearance: "dark", // 默认终端（暗色）模式，与预览站保持一致
  ignoreDeadLinks: [/^\.\.?\//, /\.(css|js|py|sh|json|html)$/],
  head: [
    ["meta", { name: "referrer", content: "no-referrer" }], // 干员页样例引用 static.prts.wiki 资源，需关闭 referrer
    // 首屏渲染前将 VitePress 外观偏好同步到 html[data-theme]，避免闪烁
    [
      "script",
      {},
      `(()=>{try{var s=localStorage.getItem("vitepress-theme-appearance")||"dark";var d=s==="dark"||(s==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.setAttribute("data-theme",d?"dark":"light")}catch(e){}})()`,
    ],
  ],
  markdown: {
    config: md => demoPlugin(md),
  },
  themeConfig: {
    logo: { src: "/preview/assets/camp/rhodes.png", alt: "" },
    siteTitle: "PRTS Design",
    nav: [
      { text: "指南", link: "/guide/", activeMatch: "^/guide/" },
      { text: "设计基础", link: "/foundations/principles", activeMatch: "^/foundations/" },
      { text: "组件", link: "/components/", activeMatch: "^/(components|arknights)/" },
      {
        text: "皮肤",
        activeMatch: "^/(content|chrome)/",
        items: [
          { text: "MediaWiki 内容样式", link: "/content/", activeMatch: "^/content/" },
          { text: "皮肤骨架", link: "/chrome/", activeMatch: "^/chrome/" },
        ],
      },
      { text: "整页样例", link: "/patterns/", activeMatch: "^/patterns/" },
      { text: "Storybook", link: process.env.NODE_ENV === "production" ? "/storybook/" : "http://localhost:6006/", target: "_blank" },
    ],
    sidebar,
    akdsTabs,
    outline: { level: [2, 3], label: "本页目录" },
    socialLinks: [{ icon: "github", link: REPO }],
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索", buttonAriaLabel: "搜索" },
          modal: {
            displayDetails: "显示详情",
            resetButtonTitle: "清除",
            backButtonTitle: "关闭",
            noResultsText: "没有找到相关内容",
            footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
          },
        },
      },
    },
    docFooter: { prev: "上一页", next: "下一页" },
    darkModeSwitchLabel: "外观",
    lightModeSwitchTitle: "切换到档案模式（浅色）",
    darkModeSwitchTitle: "切换到终端模式（深色）",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "回到顶部",
    footer: { message: "文档文本遵循 CC BY-NC-SA 4.0 · 游戏素材版权归鹰角网络所有", copyright: "PRTS.wiki · PRTS Design" },
  },
  vite: {
    plugins: [akdsMeta()],
    resolve: { alias: { "@mooncellwiki/prts-design-vue": fileURLToPath(new URL("../../packages/vue/src/index.ts", import.meta.url)) } },
    server: { fs: { allow: [resolve(site, "..")] } },
  },
});
