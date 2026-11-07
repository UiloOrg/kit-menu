# UMenu 菜单

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

纵向导航菜单。

- 分类：导航
- 起始版本：0.1.0
- 文档：[menu](../../../docs/components/menu.md)

## 安装

```bash
pnpm add @uilo/kit-menu
```

按需引入样式：

```ts
import '@uilo/kit-menu/style.css';
```

## 使用

```vue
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
```

## API

### 属性

| 属性           | 类型              | 默认值       | 说明         |
| -------------- | ----------------- | ------------ | ------------ |
| `items?`       | `MenuItem[]`      | `—`          | 菜单项。     |
| `modelValue?`  | `string`          | `—`          | 当前选中项。 |
| `orientation?` | `MenuOrientation` | `'vertical'` | 排列方向。   |
| `label?`       | `string`          | `—`          | 可访问名称。 |

### 事件

| 事件                | 参数            | 说明               |
| ------------------- | --------------- | ------------------ |
| `update:modelValue` | `[key: string]` | 选中项变化。       |
| `select`            | `[key: string]` | 选中项变化后触发。 |

## 示例

- `BasicDemo.vue`：基础用法
