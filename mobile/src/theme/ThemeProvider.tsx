import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { darkColors, lightColors, type ColorTokens } from './colors';
import { radii, spacing } from './spacing';
import { typography } from './typography';

export type ColorSchemeName = 'light' | 'dark';

export interface Theme {
  scheme: ColorSchemeName;
  colors: ColorTokens;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
}

export function createTheme(scheme: ColorSchemeName): Theme {
  return {
    scheme,
    colors: scheme === 'dark' ? darkColors : lightColors,
    spacing,
    radii,
    typography,
  };
}

const ThemeContext = createContext<Theme>(createTheme('dark'));

interface ThemeProviderProps {
  children: ReactNode;
  /** Force a scheme (tests, previews). Defaults to the system setting. */
  scheme?: ColorSchemeName;
}

/** Follows the Android system light/dark setting; dark is the fallback. */
export function ThemeProvider({ children, scheme }: ThemeProviderProps) {
  const system = useColorScheme();
  const resolved: ColorSchemeName =
    scheme ?? (system === 'light' ? 'light' : 'dark');
  const theme = useMemo(() => createTheme(resolved), [resolved]);
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
