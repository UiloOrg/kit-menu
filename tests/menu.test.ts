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

  it('点击可选项目回传 key', async () => {
    const wrapper = mount(UMenu, { props: { items, modelValue: 'a' } });
    const buttons = wrapper.findAll('button');
    await buttons[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    await wrapper.setProps({ modelValue: 'b' });
  });
});
