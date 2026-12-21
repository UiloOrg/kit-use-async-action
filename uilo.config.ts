import { defineUiloConfig } from '@uilo/config/docs';
import { functions } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: functions,
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-use-async-action',
      slug: 'kit-use-async-action',
      siteId: 'kit',
      sitePath: 'components/kit-use-async-action',
      category: { 'zh-CN': '组合式函数', 'en-US': 'Hooks' },
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
