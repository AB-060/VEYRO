/**
 * VEYRO colour tokens.
 *
 * Screens never use raw colour values: they read semantic tokens from the
 * active theme (see ThemeProvider). Add new tokens here, in both palettes.
 */
export interface ColorTokens {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentPressed: string;
  onAccent: string;
  accentSoft: string;
  warning: string;
  warningSoft: string;
  statusBar: 'light-content' | 'dark-content';
}

const palette = {
  ink950: '#07090C',
  ink900: '#0C0F14',
  ink850: '#12161D',
  ink800: '#1A1F28',
  ink700: '#262D39',
  ink500: '#5A6475',
  ink400: '#8A93A3',
  ink200: '#D5DAE1',
  ink100: '#E9ECF1',
  ink050: '#F5F7FA',
  white: '#FFFFFF',
  mint400: '#4FD1B5',
  mint500: '#2FB89B',
  mint600: '#14876F',
  mint700: '#0E6B58',
  amber400: '#F5B94A',
  amber600: '#B7791F',
} as const;

export const darkColors: ColorTokens = {
  background: palette.ink950,
  surface: palette.ink900,
  surfaceElevated: palette.ink850,
  border: palette.ink800,
  textPrimary: palette.ink050,
  textSecondary: palette.ink200,
  textMuted: palette.ink400,
  accent: palette.mint400,
  accentPressed: palette.mint500,
  onAccent: palette.ink950,
  accentSoft: 'rgba(79, 209, 181, 0.12)',
  warning: palette.amber400,
  warningSoft: 'rgba(245, 185, 74, 0.12)',
  statusBar: 'light-content',
};

export const lightColors: ColorTokens = {
  background: palette.ink050,
  surface: palette.white,
  surfaceElevated: palette.white,
  border: palette.ink100,
  textPrimary: palette.ink900,
  textSecondary: palette.ink700,
  textMuted: palette.ink500,
  accent: palette.mint600,
  accentPressed: palette.mint700,
  onAccent: palette.white,
  accentSoft: 'rgba(20, 135, 111, 0.10)',
  warning: palette.amber600,
  warningSoft: 'rgba(183, 121, 31, 0.12)',
  statusBar: 'dark-content',
};
