export const palette = {
  cream: '#FAF5F1',
  creamDeep: '#F3E9E2',
  sand: '#EDE0D6',
  blush: '#F6D9DC',
  blushDeep: '#EFC0C6',
  charcoal: '#221A19',
  charcoalDeep: '#140F0E',
  espresso: '#382A28',
  mocha: '#9C8981',
  mochaLight: '#B9ACA5',
  red: '#E14B4B',
  redDeep: '#C63A3E',
  redSoft: '#F5C9C9',
  white: '#FFFFFF',
  black: '#0C0A09',
} as const;

export type ThemeColors = {
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceRaised: string;
  surfaceAlt: string;
  border: string;
  borderSoft: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  onAccent: string;
  success: string;
  warning: string;
  shadow: string;
  tabBarBackground: string;
};

export const lightColors: ThemeColors = {
  background: palette.cream,
  backgroundAlt: palette.creamDeep,
  surface: palette.white,
  surfaceRaised: palette.white,
  surfaceAlt: palette.creamDeep,
  border: '#E9DCD2',
  borderSoft: '#F0E5DC',
  textPrimary: palette.charcoal,
  textSecondary: '#7A6A64',
  textTertiary: '#A4948C',
  accent: palette.red,
  accentDeep: palette.redDeep,
  accentSoft: palette.blush,
  onAccent: palette.white,
  success: '#5B8A6B',
  warning: '#C98A3E',
  shadow: 'rgba(56, 34, 30, 0.10)',
  tabBarBackground: 'rgba(250, 245, 241, 0.92)',
};

export const darkColors: ThemeColors = {
  background: palette.charcoalDeep,
  backgroundAlt: '#1B1413',
  surface: '#1E1615',
  surfaceRaised: '#241A19',
  surfaceAlt: '#241A19',
  border: '#332624',
  borderSoft: '#2A201F',
  textPrimary: '#F6EDE8',
  textSecondary: '#B7A79F',
  textTertiary: '#8B7B74',
  accent: '#FF6E63',
  accentDeep: '#E85A50',
  accentSoft: '#3D2426',
  onAccent: palette.white,
  success: '#7DAE8B',
  warning: '#E0A559',
  shadow: 'rgba(0, 0, 0, 0.35)',
  tabBarBackground: 'rgba(20, 15, 14, 0.9)',
};

export const moodColors = {
  amazing: '#E14B4B',
  happy: '#E0A559',
  okay: '#8FAF8A',
  low: '#7A93B8',
  hard: '#8B7B9E',
};
