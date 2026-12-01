import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import { UMenu } from '../src';

const items = [
  { key: 'a', label: 'A' },
  { key: 'b', label: 'B', disabled: true },
];

describe('UMenu', () => {
  it('标记当前项', () => {
    const wrapper = mount(UMenu, { props: { items, modelValue: 'a' } });
    expect(wrapper.find('[aria-current="true"]').text()).toBe('A');
  });

  it('渲染配置的图标，折叠时只显示图标并保留可访问名称', () => {
    const items = [{ key: 'home', label: '首页', icon: 'chevron-right' as const }];
    const wrapper = mount(UMenu, { props: { items, collapsed: true } });
    expect(wrapper.find('.u-menu').classes()).toContain('is-collapsed');
    expect(wrapper.find('.u-menu__icon').exists()).toBe(true);
    expect(wrapper.text()).not.toContain('首页');
    expect(wrapper.find('button').attributes('aria-label')).toBe('首页');
  });

  it('折叠且无图标时使用首字文本 icon', () => {
    const wrapper = mount(UMenu, {
      props: { items: [{ key: 'apps', label: '应用' }], collapsed: true },
    });
    expect(wrapper.find('.u-menu__glyph').text()).toBe('应');
  });

  it('点击可用项回传 key，禁用项不响应', async () => {
    const wrapper = mount(UMenu, { props: { items } });
    const buttons = wrapper.findAll('button');
    await buttons[0]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a']);
    expect(wrapper.emitted('select')?.[0]).toEqual(['a']);
    await buttons[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
  });

  it('方向键跳过禁用项并支持 Home/End', async () => {
    const wrapper = mount(UMenu, {
      props: {
        items: [
          { key: 'a', label: 'A' },
          { key: 'b', label: 'B', disabled: true },
          { key: 'c', label: 'C' },
        ],
      },
      attachTo: document.body,
    });
    await nextTick();
    const buttons = wrapper.findAll('button');
    const list = wrapper.find('.u-menu__list');
    buttons[0]!.element.focus();
    await list.trigger('keydown', { key: 'ArrowDown' });
    expect(document.activeElement?.textContent?.trim()).toBe('C');
    await list.trigger('keydown', { key: 'ArrowDown' });
    expect(document.activeElement?.textContent?.trim()).toBe('A');
    await list.trigger('keydown', { key: 'End' });
    expect(document.activeElement?.textContent?.trim()).toBe('C');
    await list.trigger('keydown', { key: 'Home' });
    expect(document.activeElement?.textContent?.trim()).toBe('A');
    wrapper.unmount();
  });

  it('水平菜单使用左右方向键并声明方向', async () => {
    const wrapper = mount(UMenu, {
      props: {
        items: [
          { key: 'a', label: 'A' },
          { key: 'b', label: 'B', disabled: true },
          { key: 'c', label: 'C' },
        ],
        orientation: 'horizontal',
      },
      attachTo: document.body,
    });
    await nextTick();
    expect(wrapper.find('.u-menu__list').attributes('aria-orientation')).toBe('horizontal');
    const buttons = wrapper.findAll('button');
    buttons[0]!.element.focus();
    await wrapper.find('.u-menu__list').trigger('keydown', { key: 'ArrowRight' });
    expect(document.activeElement?.textContent?.trim()).toBe('C');
    wrapper.unmount();
  });
});
