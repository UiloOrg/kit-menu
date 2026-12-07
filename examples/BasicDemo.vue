<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">工作台</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="主导航" />
      </UAppAside>
      <UAppMain class="layout__main">当前页面：{{ current }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
