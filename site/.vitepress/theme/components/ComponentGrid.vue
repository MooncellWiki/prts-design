<script setup lang="ts">
/** 组件总览：按分组与分类展示全部组件，标出 CSS 与 Vue 两种实现的状态 */
import { useData, withBase } from "vitepress";

import { CATEGORY_LABEL, CATEGORY_ORDER, components, GROUP_LABEL, STATUS_LABEL, type ComponentEntry } from "../../registry";

const { theme } = useData();
const link = (c: ComponentEntry) => withBase(theme.value.akdsTabs?.[c.id]?.length ? `/${c.group}/${c.id}/` : `/${c.group}/${c.id}`);
const groups = (["components", "arknights"] as const).map(g => ({
  g,
  categories: CATEGORY_ORDER[g].map(cat => ({
    cat,
    label: CATEGORY_LABEL[cat],
    items: components.filter(c => c.category === cat).sort((a, b) => a.name.localeCompare(b.name)),
  })),
}));
</script>

<template>
  <section v-for="{ g, categories } in groups" :key="g" class="akd-grid-section">
    <h2 :id="g">{{ GROUP_LABEL[g] }}</h2>
    <div v-for="cGroup in categories" :key="cGroup.cat" class="akd-grid-cat">
      <h3 :id="cGroup.cat">{{ cGroup.label }}</h3>
      <div class="akd-grid">
        <a v-for="c in cGroup.items" :key="c.id" :href="link(c)" class="akd-card">
          <span class="akd-card__name">{{ c.zh }} <span>{{ c.name }}</span></span>
          <span class="akd-card__desc">{{ c.description }}</span>
          <span class="akd-card__impl">
            <span :class="['akd-status', `is-${c.css.status}`]">CSS · {{ STATUS_LABEL[c.css.status] }}</span>
            <span v-if="c.vue" :class="['akd-status', `is-${c.vue.status}`]">Vue · {{ STATUS_LABEL[c.vue.status] }}</span>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
