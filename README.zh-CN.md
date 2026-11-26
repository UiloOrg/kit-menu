# UMenu 菜单

[English](https://github.com/UiloOrg/kit-menu/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

纵向导航菜单。

- 分类：导航
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-menu](https://github.com/UiloOrg/kit-menu)

## 安装

```bash
pnpm add @uilo/kit-menu
```

## 使用

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">工作台</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="主导航" />
      </UAppAside>
      <UAppMain class="layout__main">当前页面：{{ current }}</UAppMain>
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

## 示例

- `BasicDemo.vue`：基础用法
- `HorizontalDemo.vue`：水平排列
- `DisabledDemo.vue`：禁用项
- `EventDemo.vue`：受控与选择事件
- `CollapsedDemo.vue`：折叠为图标模式

## API

### 属性

| 属性           | 类型              | 默认值       | 说明             |
| -------------- | ----------------- | ------------ | ---------------- |
| `items?`       | `MenuItem[]`      | `—`          | 菜单项。         |
| `modelValue?`  | `string`          | `—`          | 当前选中项。     |
| `orientation?` | `MenuOrientation` | `'vertical'` | 排列方向。       |
| `label?`       | `string`          | `—`          | 可访问名称。     |
| `collapsed?`   | `boolean`         | `false`      | 折叠为图标模式。 |

### 事件

| 事件                | 参数            | 说明               |
| ------------------- | --------------- | ------------------ |
| `update:modelValue` | `[key: string]` | 选中项变化。       |
| `select`            | `[key: string]` | 选中项变化后触发。 |

### 类型定义

#### `MenuItem`

菜单项。

| 字段        | 类型       | 默认值  | 说明                                                        |
| ----------- | ---------- | ------- | ----------------------------------------------------------- |
| `key`       | `string`   | `—`     | 唯一键。                                                    |
| `label`     | `string`   | `—`     | 可见文本。                                                  |
| `icon?`     | `IconName` | `—`     | 图标名；折叠时仅显示图标，无图标时回退为文本 icon（首字）。 |
| `disabled?` | `boolean`  | `false` | 是否禁用。                                                  |

#### `MenuOrientation`

菜单方向。

```ts
'vertical' | 'horizontal';
```
