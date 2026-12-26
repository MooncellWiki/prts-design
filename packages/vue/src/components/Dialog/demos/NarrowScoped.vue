<script setup lang="ts">
import { ref } from "vue";

import AkButton from "../../Button/AkButton.vue";
import AkDialog from "../AkDialog.vue";

const openSm = ref(false);
const openLg = ref(false);
</script>

<template>
  <div class="ak-flex ak-wrap ak-gap-2">
    <AkButton id="open-sm" @click="openSm = true">打开 sm</AkButton>
    <AkButton id="open-lg" @click="openLg = true">打开 lg</AkButton>

    <AkDialog
      id="narrow-sm"
      v-model="openSm"
      size="sm"
      title="音量设置"
    >
      窄屏 sm 对话框
    </AkDialog>

    <AkDialog
      id="narrow-lg"
      v-model="openLg"
      size="lg"
      class="ak-demo-scoped-dialog"
      title="char_130_doberm_ex#char_130_doberm_ex_long_unbreakable_filename.png"
    >
      <div class="ak-demo-scoped-grid">
        <div class="ak-demo-scoped-cell">主栏</div>
        <div class="ak-demo-scoped-cell">侧栏</div>
      </div>
    </AkDialog>
  </div>
</template>

<style scoped>
.ak-demo-scoped-dialog {
  --ak-demo-scoped-hit: 1;
}

.ak-demo-scoped-dialog :deep(.ak-dialog__body) {
  container-type: inline-size;
}

.ak-demo-scoped-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 160px;
  gap: 8px;
}

@container (max-width: 480px) {
  .ak-demo-scoped-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
