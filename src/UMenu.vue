<script lang="ts">
/**
 * 菜单项。
 * @en Menu item.
 */
export interface MenuItem {
  /**
   * 唯一键。
   * @en Unique key.
   */
  key: string;
  /**
   * 可见文本。
   * @en Visible text.
   */
  label: string;
  /**
   * 图标名；折叠时仅显示图标，无图标时回退为文本 icon（首字）。
   * @en Icon name; collapsed mode renders the icon, or the first character as a text icon.
   */
  icon?: IconName;
  /**
   * 是否禁用。
   * @en Whether disabled.
   * @default false
   */
  disabled?: boolean;
}

/**
 * 菜单方向。
 * @en Menu direction.
 */
export type MenuOrientation = 'vertical' | 'horizontal';

/** 菜单属性。 */
export interface Props {
  /**
   * 菜单项。
   * @en Menu item.
   */
  items?: MenuItem[];
  /** 当前选中项。 */
  modelValue?: string;
  /**
   * 排列方向。
   * @default 'vertical'
   */
  orientation?: MenuOrientation;
  /** 可访问名称。 */
  label?: string;
  /**
   * 折叠为图标模式。
   * @default false
   * @en Collapse into icon-only mode.
   */
  collapsed?: boolean;
}

/** 菜单事件。 */
export interface Emits {
  /** 选中项变化。 */
  'update:modelValue': [key: string];
  /** 选中项变化后触发。 */
  select: [key: string];
}
</script>

<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import type { IconName } from '@uilo/kit-icon';

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  modelValue: '',
  orientation: 'vertical',
  label: '',
  collapsed: false,
});
const emit = defineEmits<Emits>();

const select = (item: MenuItem): void => {
  if (item.disabled || item.key === props.modelValue) return;
  emit('update:modelValue', item.key);
  emit('select', item.key);
};
</script>

<template>
  <nav
    class="u-menu"
    :class="[`u-menu--${orientation}`, { 'is-collapsed': collapsed }]"
    v-bind="label ? { 'aria-label': label } : {}"
  >
    <ul class="u-menu__list" role="menu">
      <li v-for="item in items" :key="item.key" role="none">
        <button
          type="button"
          role="menuitem"
          class="u-menu__item"
          :class="{ 'is-active': item.key === modelValue }"
          :disabled="item.disabled"
          :aria-current="item.key === modelValue ? 'true' : undefined"
          :aria-label="collapsed ? item.label : undefined"
          :title="collapsed ? item.label : undefined"
          @click="select(item)"
        >
          <UIcon v-if="item.icon" :name="item.icon" class="u-menu__icon" />
          <span v-if="collapsed && !item.icon" class="u-menu__glyph" aria-hidden="true">
            {{ item.label.slice(0, 1) }}
          </span>
          <span v-if="!collapsed" class="u-menu__label">{{ item.label }}</span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.u-menu__list {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  margin: 0;
  padding: var(--uilo-space-1);
  list-style: none;
}

.u-menu--horizontal .u-menu__list {
  flex-direction: row;
}

.u-menu__item {
  display: flex;
  width: 100%;
  gap: var(--uilo-space-2);
  align-items: center;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-13);
  text-align: left;
  transition: padding-inline var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-menu__item:hover:where(:not(:disabled)) {
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
}

.u-menu.is-collapsed .u-menu__item {
  /* 保持左对齐，只收窄水平内边距：图标随容器宽度平滑收拢，不会先跳到容器中心 */
  padding-inline: var(--uilo-space-2);
}

.u-menu__icon,
.u-menu__glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.u-menu__glyph {
  font-weight: var(--uilo-font-weight-medium);
}

.u-menu__item.is-active {
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
}

.u-menu__item:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-menu__item:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
