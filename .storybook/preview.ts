import type { Preview } from "@storybook/nextjs";// .storybook/preview.js
import { CssBaseline, ThemeProvider } from '@mui/material';
import { withThemeFromJSXProvider } from '@storybook/addon-themes';
import { baseTheme, pelicanTheme, osgTheme, chtcTheme, pathTheme, htcondorTheme } from '../src/themes';

const decorators = [
  withThemeFromJSXProvider({
    themes: {
      base: baseTheme,
      pelican: pelicanTheme,
      osg: osgTheme,
      chtc: chtcTheme,
      path: pathTheme,
      htcondor: htcondorTheme
    },
    defaultTheme: 'osg',
    Provider: ThemeProvider,
    GlobalStyles: CssBaseline,
  }),
]

const preview: Preview = {
  decorators,
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
