<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('home');
const items = [
  { key: 'home', label: 'Home' },
  { key: 'apps', label: 'Apps' },
  { key: 'settings', label: 'Settings' },
];
</script>

<template>
  <UMenu v-model="active" :items="items" label="Main navigation" />
</template>
