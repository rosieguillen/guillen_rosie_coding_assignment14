import type { StorybookConfig } from '@storybook/react-vite';
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: [{ from: '../public/assets', to: '/assets' }],
  core: { disableTelemetry: true },
  viteFinal: async (config) => ({ ...config, publicDir: false }),
};
export default config;
