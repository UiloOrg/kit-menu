<script setup lang="ts">
import { UAppAside, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const items: MenuItem[] = [
  { key: 'home', label: '首页', icon: 'home' },
  { key: 'files', label: '文件', icon: 'folder' },
  { key: 'settings', label: '设置', icon: 'settings' },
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
      label="菜单布局侧栏"
      toggle-label="折叠菜单"
    >
      <UMenu v-model="active" :items="items" :collapsed="collapsed" label="主导航" />
    </UAppAside>
    <UAppMain class="menu-collapsed__main">当前页面：{{ current }}</UAppMain>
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
