# UMenu Menu

English | [简体中文](https://github.com/UiloOrg/kit-menu/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Vertical navigation menu.

- Category：Navigation
- Since：0.1.0
- Repository：[UiloOrg/kit-menu](https://github.com/UiloOrg/kit-menu)

## Install

```bash
pnpm add @uilo/kit-menu
```

## Usage

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: 'Overview' },
  { key: 'activity', label: 'Activity' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">Workspace</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="Main navigation" />
      </UAppAside>
      <UAppMain class="layout__main">Current page: {{ current }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: 220px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: 1px solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: 1px solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `HorizontalDemo.en-US.vue`: Horizontal orientation
- `DisabledDemo.en-US.vue`: Disabled items
- `EventDemo.en-US.vue`: Controlled with select event
- `CollapsedDemo.en-US.vue`: Collapsed icon-only mode

## API

### Props

| Prop           | Type              | Default      | Description                   |
| -------------- | ----------------- | ------------ | ----------------------------- |
| `items?`       | `MenuItem[]`      | `—`          | Menu items.                   |
| `modelValue?`  | `string`          | `—`          | Active key.                   |
| `orientation?` | `MenuOrientation` | `'vertical'` | Orientation.                  |
| `label?`       | `string`          | `—`          | Accessible name.              |
| `collapsed?`   | `boolean`         | `false`      | Collapse into icon-only mode. |

### Events

| Event               | Payload         | Description                           |
| ------------------- | --------------- | ------------------------------------- |
| `update:modelValue` | `[key: string]` | Emitted when the active item changes. |
| `select`            | `[key: string]` | Emitted after selection changes.      |

### Type definitions

#### `MenuItem`

菜单项。

| Field       | Type       | Default | Description                                                                        |
| ----------- | ---------- | ------- | ---------------------------------------------------------------------------------- |
| `key`       | `string`   | `—`     | 唯一键。                                                                           |
| `label`     | `string`   | `—`     | 可见文本。                                                                         |
| `icon?`     | `IconName` | `—`     | Icon name; collapsed mode renders the icon, or the first character as a text icon. |
| `disabled?` | `boolean`  | `false` | 是否禁用。                                                                         |

#### `MenuOrientation`

菜单方向。

```ts
'vertical' | 'horizontal';
```
