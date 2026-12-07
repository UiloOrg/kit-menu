<script setup lang="ts">
import { UAppAside, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const items: MenuItem[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'files', label: 'Files', icon: 'folder' },
  { key: 'settings', label: 'Settings', icon: 'settings' },
];
const active = ref('home');
const collapsed = ref(false);
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="menu-collapsed">
    <UAppAside
      v-model:collapsed="collapsed"
      class="menu-collapsed__aside"
      width="160px"
      collapsible
      toggle-placement="header"
      label="Menu layout aside"
      toggle-label="Collapse menu"
    >
      <UMenu v-model="active" :items="items" :collapsed="collapsed" label="Main navigation" />
    </UAppAside>
    <UAppMain class="menu-collapsed__main">Current page: {{ current }}</UAppMain>
  </UAppShell>
</template>

<style scoped>
.menu-collapsed {
  height: calc(200 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.menu-collapsed__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.menu-collapsed__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
