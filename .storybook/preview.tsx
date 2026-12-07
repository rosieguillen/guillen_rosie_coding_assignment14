import React from 'react';
import type { Preview } from '@storybook/react';
import '../src/styles.css';
const preview: Preview = {
  parameters: { layout: 'padded', controls: { expanded: true } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '960px', padding: '16px' }}>
        <Story />
      </div>
    ),
  ],
};
export default preview;
