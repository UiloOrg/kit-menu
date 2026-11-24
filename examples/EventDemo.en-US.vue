<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('home');
const lastSelected = ref('Home');
const items = [
  { key: 'home', label: 'Home' },
  { key: 'apps', label: 'Apps' },
  { key: 'settings', label: 'Settings' },
];

const onSelect = (key: string): void => {
  lastSelected.value = items.find((item) => item.key === key)?.label ?? key;
};
</script>

<template>
  <div>
    <UMenu v-model="active" :items="items" label="Main navigation" @select="onSelect" />
    <p>Last selected: {{ lastSelected }}</p>
  </div>
</template>
