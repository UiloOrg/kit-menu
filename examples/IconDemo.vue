<script setup lang="ts">
import { ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const active = ref('apps');
const items: MenuItem[] = [
  { key: 'home', label: '首页', icon: 'chevron-right' },
  { key: 'apps', label: '应用', icon: 'more-horizontal' },
  { key: 'settings', label: '设置', icon: 'arrow-right' },
];
</script>

<template>
  <div class="menu-icons">
    <UMenu v-model="active" :items="items" label="图标菜单" />
    <UMenu v-model="active" :items="items" collapsed label="折叠菜单" />
  </div>
</template>

<style scoped>
.menu-icons {
  display: flex;
  gap: var(--uilo-space-4);
  align-items: flex-start;
}
</style>
