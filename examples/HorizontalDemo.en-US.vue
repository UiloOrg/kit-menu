<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('overview');
const items = [
  { key: 'overview', label: 'Overview' },
  { key: 'activity', label: 'Activity' },
  { key: 'settings', label: 'Settings' },
];
</script>

<template>
  <UMenu v-model="active" :items="items" orientation="horizontal" label="View switch" />
</template>
