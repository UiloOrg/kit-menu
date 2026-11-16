<script setup lang="ts">
import type { Emits, MenuItem, Props } from './menu.types';

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  modelValue: '',
  orientation: 'vertical',
  label: '',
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
    :class="`u-menu--${orientation}`"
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
          @click="select(item)"
        >
          {{ item.label }}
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
  align-items: center;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-13);
  text-align: left;
}

.u-menu__item:hover:where(:not(:disabled)) {
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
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
