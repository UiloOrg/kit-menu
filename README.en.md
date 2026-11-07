# UMenu Menu

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Vertical navigation menu.

- Category：Navigation
- Since：0.1.0
- Docs：[menu](../../../docs/en/components/menu.md)

## Install

```bash
pnpm add @uilo/kit-menu
```

Import styles：

```ts
import '@uilo/kit-menu/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop           | Type              | Default      | Description      |
| -------------- | ----------------- | ------------ | ---------------- |
| `items?`       | `MenuItem[]`      | `—`          | Menu items.      |
| `modelValue?`  | `string`          | `—`          | Active key.      |
| `orientation?` | `MenuOrientation` | `'vertical'` | Orientation.     |
| `label?`       | `string`          | `—`          | Accessible name. |

### Events

| Event               | Payload         | Description                           |
| ------------------- | --------------- | ------------------------------------- |
| `update:modelValue` | `[key: string]` | Emitted when the active item changes. |
| `select`            | `[key: string]` | Emitted after selection changes.      |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
