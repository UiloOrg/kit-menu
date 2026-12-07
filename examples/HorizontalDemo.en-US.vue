<script setup lang="ts">
import { UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: 'Overview' },
  { key: 'activity', label: 'Activity' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">
      <UMenu v-model="active" :items="items" orientation="horizontal" label="View switch" />
    </UAppHeader>
    <UAppMain class="layout__main">Current view: {{ current }}</UAppMain>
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
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
