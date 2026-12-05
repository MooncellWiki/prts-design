/**
 * 组件注册表：文档站侧栏、组件总览和组件页头都从这里读取元数据。
 * 每个组件对应一份纯 CSS 样式表（packages/css/src/）以及可选的 Vue 3 组件实现（packages/vue/src/components/）。
 * 新增组件时，在 entries/<分组>.ts 里补充条目，并新增对应文档页。
 */
import display from "./entries/display";
import feedback from "./entries/feedback";
import form from "./entries/form";
import navigation from "./entries/navigation";
import operator from "./entries/operator";
import profile from "./entries/profile";
import skill from "./entries/skill";
import world from "./entries/world";

export type Status = "ready" | "experimental" | "deprecated" | "planned";

export type ComponentCategory =
  | "basic"
  | "form"
  | "display"
  | "navigation"
  | "feedback"
  | "operator"
  | "skill"
  | "profile"
  | "world";

export interface ComponentEntry {
  id: string;
  group: "components" | "arknights";
  category: ComponentCategory;
  /** 英文名（Storybook 标题、组件名） */
  name: string;
  /** 中文名 */
  zh: string;
  /** 一句话说明用途 */
  description: string;
  /** CSS 实现：packages/css/src/ 下的文件路径与状态 */
  css: { files: string[]; status: Status };
  /** Vue 实现：packages/vue/src/components/<dir>/ 下的组件与状态 */
  vue?: { dir: string; components: string[]; status: Status };
  /** Storybook 标题前缀（例如 Components/Button → components-button） */
  storybook?: string;
  /** 对应的 prts.wiki 现网模板或 Widget */
  template?: string;
}

export const CATEGORY_ORDER: Record<ComponentEntry["group"], ComponentCategory[]> = {
  components: ["basic", "form", "display", "navigation", "feedback"],
  arknights: ["operator", "skill", "profile", "world"],
};

export const CATEGORY_LABEL: Record<ComponentCategory, string> = {
  basic: "基础与布局",
  form: "表单与输入",
  display: "数据展示",
  navigation: "导航与切换",
  feedback: "提示与反馈",
  operator: "干员身份",
  skill: "技能与养成",
  profile: "属性与档案",
  world: "关卡与活动",
};

export const components: ComponentEntry[] = [
  {
    id: "button",
    group: "components",
    category: "basic",
    name: "Button",
    zh: "按钮",
    description: "用于触发操作。支持主按钮、黑白反色强动作、危险斜纹等多种外观，同一区域建议只放一个主按钮。",
    css: { files: ["components/button.css"], status: "ready" },
    vue: { dir: "Button", components: ["AkButton", "AkButtonGroup"], status: "experimental" },
    storybook: "components-button",
  },
  {
    id: "tag",
    group: "components",
    category: "display",
    name: "Tag",
    zh: "标签",
    description: "短小的分类或状态标记。常规状态采用浅底配彩字，醒目的红底仅用于 NEW 或重要提醒。",
    css: { files: ["components/tag.css"], status: "ready" },
    vue: { dir: "Tag", components: ["AkTag"], status: "experimental" },
    storybook: "components-tag",
  },
  {
    id: "cbox",
    group: "components",
    category: "feedback",
    name: "Cbox",
    zh: "正文提示框",
    description: "供编辑写在百科正文里的提示条，用于「另见」「存档说明」「剧透提醒」等场景，对应现网 {{Cbox2}}。",
    css: { files: ["components/cbox.css"], status: "ready" },
    vue: { dir: "Cbox", components: ["AkCbox"], status: "experimental" },
    storybook: "components-cbox",
    template: "Template:Cbox2",
  },
  {
    id: "tabs",
    group: "components",
    category: "navigation",
    name: "Tabs",
    zh: "标签页",
    description: "在同一块区域内切换多组平级内容，提供下划线、胶囊、块状和左侧竖排四种风格。",
    css: { files: ["components/tabs.css"], status: "ready" },
    vue: { dir: "Tabs", components: ["AkTabs", "AkTabPane", "AkTab"], status: "experimental" },
    storybook: "components-tabs",
  },
  {
    id: "item",
    group: "arknights",
    category: "skill",
    name: "Item",
    zh: "道具",
    description: "展示游戏内道具图标与数量，直接复用现网带框合成图，也支持为透明素材叠加稀有度底框。",
    css: { files: ["arknights/item.css", "arknights/materials.css"], status: "ready" },
    vue: { dir: "Item", components: ["AkItem", "AkItemList"], status: "experimental" },
    storybook: "arknights-item",
    template: "Template:道具图标",
  },
  ...display,
  ...feedback,
  ...navigation,
  ...form,
  ...operator,
  ...skill,
  ...profile,
  ...world,
];

export const STATUS_LABEL: Record<Status, string> = { ready: "稳定可用", experimental: "实验中", deprecated: "已弃用", planned: "规划中" };

export const GROUP_LABEL: Record<ComponentEntry["group"], string> = { components: "通用组件", arknights: "方舟专属组件" };

export const REPO = "https://github.com/MooncellWiki/prts-design";
