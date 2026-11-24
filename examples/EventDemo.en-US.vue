<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'home', label: 'Home' },
  { key: 'apps', label: 'Apps' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('home');
const lastSelected = ref('Home');

const onSelect = (key: string): void => {
  lastSelected.value = items.find((item) => item.key === key)?.label ?? key;
};
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">Main navigation</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="Main navigation" @select="onSelect" />
      </UAppAside>
      <UAppMain class="layout__main">Last selected: {{ lastSelected }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: 220px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: 1px solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: 1px solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
