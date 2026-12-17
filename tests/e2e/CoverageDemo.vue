<script setup lang="ts">
import { ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const horizontalActive = ref('home');
const items: MenuItem[] = [
  { key: 'home', label: '首页' },
  { key: 'apps', label: '应用' },
  { key: 'settings', label: '设置' },
];

const disabledActive = ref('profile');
const disabledItems: MenuItem[] = [
  { key: 'profile', label: '个人资料' },
  { key: 'security', label: '安全设置' },
  { key: 'billing', label: '账单', disabled: true },
  { key: 'team', label: '团队', disabled: true },
];

const verticalActive = ref('home');
const selected = ref('');
const selectCount = ref(0);

const onSelect = (key: string): void => {
  selected.value = key;
  selectCount.value += 1;
};
</script>

<template>
  <section id="coverage" class="menu-coverage">
    <div id="cov-horizontal">
      <UMenu v-model="horizontalActive" :items="items" orientation="horizontal" label="横向菜单" />
      <p>{{ horizontalActive }}</p>
    </div>
    <div id="cov-disabled">
      <UMenu v-model="disabledActive" :items="disabledItems" label="禁用菜单" />
      <p>{{ disabledActive }}</p>
    </div>
    <div id="cov-vertical">
      <UMenu v-model="verticalActive" :items="items" label="纵向菜单" @select="onSelect" />
      <p id="cov-vertical-value">{{ verticalActive }}</p>
      <p id="cov-selected">{{ selected || '无' }}</p>
      <p id="cov-select-count">{{ selectCount }}</p>
    </div>
  </section>
</template>

<style scoped>
.menu-coverage {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-4);
}
</style>
