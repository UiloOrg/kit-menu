<script setup lang="ts">
import { ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const active = ref('apps');
const items: MenuItem[] = [
  { key: 'home', label: 'Home', icon: 'chevron-right' },
  { key: 'apps', label: 'Apps', icon: 'more-horizontal' },
  { key: 'settings', label: 'Settings', icon: 'arrow-right' },
];
</script>

<template>
  <div class="menu-icons">
    <UMenu v-model="active" :items="items" label="Icon menu" />
    <UMenu v-model="active" :items="items" collapsed label="Collapsed menu" />
  </div>
</template>

<style scoped>
.menu-icons {
  display: flex;
  gap: var(--uilo-space-4);
  align-items: flex-start;
}
</style>
