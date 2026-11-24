<script setup lang="ts">
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const active = ref('profile');
const items = [
  { key: 'profile', label: 'Profile' },
  { key: 'security', label: 'Security' },
  { key: 'billing', label: 'Billing', disabled: true },
  { key: 'team', label: 'Team', disabled: true },
];
</script>

<template>
  <UMenu v-model="active" :items="items" label="Account settings" />
</template>
