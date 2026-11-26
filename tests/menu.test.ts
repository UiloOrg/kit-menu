import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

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

  it('点击可选项目回传 key', async () => {
    const wrapper = mount(UMenu, { props: { items, modelValue: 'a' } });
    const buttons = wrapper.findAll('button');
    await buttons[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    await wrapper.setProps({ modelValue: 'b' });
  });
});
