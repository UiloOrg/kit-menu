<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('overview');
const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
];
</script>

<template>
  <UMenu v-model="active" :items="items" orientation="horizontal" label="视图切换" />
</template>
