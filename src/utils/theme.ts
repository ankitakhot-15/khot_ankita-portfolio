export type ThemeMode = 'dark' | 'light';

export interface ThemeInfo {
  mode: ThemeMode;
  label: string;
}

export const themes: Record<ThemeMode, ThemeInfo> = {
  dark: {
    mode: 'dark',
    label: 'Dark Mode',
  },
  light: {
    mode: 'light',
    label: 'Light Mode',
  },
};
