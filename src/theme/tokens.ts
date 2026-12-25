import { Platform } from 'react-native';

export type ThemeMode = 'light' | 'dark';

export interface ColorPalette {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  primarySoft: string;
  onPrimarySoft: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  success: string;
  onSuccess: string;
  successContainer: string;
  onSuccessContainer: string;
  background: string;
  onBackground: string;
  surface: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  shadow: string;
}

export const lightColors: ColorPalette = {
  primary: '#3525CD',
  onPrimary: '#FFFFFF',
  primaryContainer: '#4F46E5',
  onPrimaryContainer: '#FFFFFF',
  primarySoft: '#EEF2FF',
  onPrimarySoft: '#312E81',
  secondary: '#58579B',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#E2DFFF',
  onSecondaryContainer: '#1D00A5',
  tertiary: '#7E3000',
  onTertiary: '#FFFFFF',
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',
  success: '#15803D',
  onSuccess: '#FFFFFF',
  successContainer: '#DCFCE7',
  onSuccessContainer: '#14532D',
  background: '#F7F7FA',
  onBackground: '#1B1B24',
  surface: '#FFFFFF',
  surfaceDim: '#DCD8E5',
  surfaceBright: '#FFFFFF',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F5F2FF',
  surfaceContainer: '#F0ECF9',
  surfaceContainerHigh: '#EAE6F4',
  surfaceContainerHighest: '#E4E1EE',
  onSurface: '#1B1B24',
  surfaceVariant: '#E3E0F4',
  onSurfaceVariant: '#464555',
  outline: '#777587',
  outlineVariant: '#C7C4D8',
  shadow: '#1B1B24',
};

export const darkColors: ColorPalette = {
  primary: '#C3C0FF',
  onPrimary: '#1D00A5',
  primaryContainer: '#4F46E5',
  onPrimaryContainer: '#FFFFFF',
  primarySoft: '#272448',
  onPrimarySoft: '#E2DFFF',
  secondary: '#C3C0FF',
  onSecondary: '#2A276A',
  secondaryContainer: '#322F5C',
  onSecondaryContainer: '#E2DFFF',
  tertiary: '#FFB695',
  onTertiary: '#571F00',
  error: '#FFB4AB',
  onError: '#690005',
  errorContainer: '#5C1414',
  onErrorContainer: '#FFDAD6',
  success: '#4ADE80',
  onSuccess: '#052E16',
  successContainer: '#144229',
  onSuccessContainer: '#DCFCE7',
  background: '#111018',
  onBackground: '#E4E1EE',
  surface: '#1A1924',
  surfaceDim: '#111018',
  surfaceBright: '#393842',
  surfaceContainerLowest: '#0E0D16',
  surfaceContainerLow: '#1B1B24',
  surfaceContainer: '#232230',
  surfaceContainerHigh: '#2C2B3B',
  surfaceContainerHighest: '#353446',
  onSurface: '#E4E1EE',
  surfaceVariant: '#464555',
  onSurfaceVariant: '#C7C4D8',
  outline: '#918FA1',
  outlineVariant: '#3B394B',
  shadow: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  section: 20,
  pageMargin: 16,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export const fontFamilies = {
  display: Platform.select({
    android: 'sans-serif-medium',
    default: undefined,
  }),
  body: Platform.select({
    android: 'sans-serif',
    default: undefined,
  }),
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace',
  }),
};

export const typography = {
  displayMobile: {
    fontFamily: fontFamilies.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.25,
    fontWeight: '600' as const,
  },
  headlineLg: {
    fontFamily: fontFamilies.display,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.2,
    fontWeight: '600' as const,
  },
  headlineMd: {
    fontFamily: fontFamilies.display,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.1,
    fontWeight: '600' as const,
  },
  titleMd: {
    fontFamily: fontFamilies.body,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: '600' as const,
  },
  titleSm: {
    fontFamily: fontFamilies.body,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    fontWeight: '600' as const,
  },
  bodyMd: {
    fontFamily: fontFamilies.body,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    fontWeight: '400' as const,
  },
  bodySm: {
    fontFamily: fontFamilies.body,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    fontWeight: '400' as const,
  },
  labelLg: {
    fontFamily: fontFamilies.body,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    fontWeight: '600' as const,
  },
  labelMd: {
    fontFamily: fontFamilies.body,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
    fontWeight: '500' as const,
  },
  labelSm: {
    fontFamily: fontFamilies.body,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.2,
    fontWeight: '500' as const,
  },
  monoMd: {
    fontFamily: fontFamilies.mono,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
    fontWeight: '500' as const,
  },
} as const;
