import 'styled-components';
import dark from './dark';
import light from './light';

const defaultTheme = {
  fontSizes: {
    small: '16px',
    medium: '18px',
    large: '20px',
  },
};

function combineTheme(theme: typeof dark) {
  return { ...defaultTheme, ...theme };
}

type SiteTheme = ReturnType<typeof combineTheme>;

declare module 'styled-components' {
  interface DefaultTheme extends SiteTheme {}
}

export { combineTheme, dark, light };
