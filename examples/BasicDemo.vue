<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('home');
const items = [
  { key: 'home', label: '首页' },
  { key: 'apps', label: '应用' },
  { key: 'settings', label: '设置' },
];
</script>

<template>
  <UMenu v-model="active" :items="items" label="主导航" />
</template>
