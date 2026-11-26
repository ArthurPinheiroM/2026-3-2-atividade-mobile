import '@/global.css';

import { Platform } from 'react-native';

/**
 * Paleta de cores oficial definida para o Diatinf X:
 * - #ffffff (Branco)
 * - #00383f (Verde-petróleo DIATINF)
 * - #323232 (Cinza grafite)
 * - #000000 (Preto)
 */
export const Palette = {
  white: '#ffffff',
  teal: '#00383f',
  charcoal: '#323232',
  black: '#000000',
  // Variações por opacidade estritamente derivadas da paleta principal
  tealTint: 'rgba(0, 56, 63, 0.06)',
  tealSoft: 'rgba(0, 56, 63, 0.12)',
  tealBorder: 'rgba(0, 56, 63, 0.25)',
  charcoalBorder: 'rgba(50, 50, 50, 0.18)',
  charcoalMuted: 'rgba(50, 50, 50, 0.72)',
  whiteMuted: 'rgba(255, 255, 255, 0.78)',
  whiteSoft: 'rgba(255, 255, 255, 0.14)',
  overlay: 'rgba(0, 0, 0, 0.55)',
} as const;

export const Colors = {
  light: {
    text: Palette.black,
    textSecondary: Palette.charcoal,
    background: Palette.white,
    backgroundElement: Palette.tealTint,
    backgroundSelected: Palette.tealSoft,
    primary: Palette.teal,
    border: Palette.charcoalBorder,
    headerBg: Palette.teal,
    headerText: Palette.white,
    tabBarBg: Palette.black,
    tabBarActive: Palette.teal,
    tabBarText: Palette.white,
  },
  dark: {
    text: Palette.black,
    textSecondary: Palette.charcoal,
    background: Palette.white,
    backgroundElement: Palette.tealTint,
    backgroundSelected: Palette.tealSoft,
    primary: Palette.teal,
    border: Palette.charcoalBorder,
    headerBg: Palette.teal,
    headerText: Palette.white,
    tabBarBg: Palette.black,
    tabBarActive: Palette.teal,
    tabBarText: Palette.white,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Breakpoints = {
  tablet: 768,
  desktop: 1080,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 1240;
