<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('profile');
const items = [
  { key: 'profile', label: '个人资料' },
  { key: 'security', label: '安全设置' },
  { key: 'billing', label: '账单', disabled: true },
  { key: 'team', label: '团队', disabled: true },
];
</script>

<template>
  <UMenu v-model="active" :items="items" label="账户设置" />
</template>
