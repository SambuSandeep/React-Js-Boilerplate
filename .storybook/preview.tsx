import '../src/styles/index.css';

import type { Preview } from '@storybook/react-vite';

import { ThemeProvider } from '../src/components/theme/ThemeProvider';
import type { Theme } from '../src/components/theme/theme-context';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Global theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
          { value: 'system', title: 'System' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    theme: 'light',
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as Theme;

      return (
        <ThemeProvider key={theme} initialTheme={theme}>
          <Story />
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
