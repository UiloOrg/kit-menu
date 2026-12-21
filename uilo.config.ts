import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UMenu',
      slug: 'menu',
      siteId: 'kit',
      sitePath: 'components/menu',
      category: { 'zh-CN': '导航', 'en-US': 'Navigation' },
      since: '0.1.0',
      examplesOrder: ['BasicDemo', 'HorizontalDemo', 'DisabledDemo', 'EventDemo', 'CollapsedDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
