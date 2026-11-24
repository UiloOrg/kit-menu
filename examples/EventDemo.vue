<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('home');
const lastSelected = ref('首页');
const items = [
  { key: 'home', label: '首页' },
  { key: 'apps', label: '应用' },
  { key: 'settings', label: '设置' },
];

const onSelect = (key: string): void => {
  lastSelected.value = items.find((item) => item.key === key)?.label ?? key;
};
</script>

<template>
  <div>
    <UMenu v-model="active" :items="items" label="主导航" @select="onSelect" />
    <p>最近选择：{{ lastSelected }}</p>
  </div>
</template>
