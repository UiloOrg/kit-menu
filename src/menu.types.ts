/** 菜单项。 */
export interface MenuItem {
  /** 唯一键。 */
  key: string;
  /** 可见文本。 */
  label: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
}

/** 菜单方向。 */
export type MenuOrientation = 'vertical' | 'horizontal';

/** 菜单属性。 */
export interface Props {
  /** 菜单项。 */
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
}

/** 菜单事件。 */
export interface Emits {
  /** 选中项变化。 */
  'update:modelValue': [key: string];
  /** 选中项变化后触发。 */
  select: [key: string];
}
