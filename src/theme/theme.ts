export const theme = {
  colors: {
    background: '#f8faf8',
    surface: '#ffffff',
    surfaceLowest: '#ffffff',
    surfaceLow: '#f2f4f2',
    surfaceContainer: '#eceeec',
    surfaceVariant: '#e1e3e1',
    onSurface: '#191c1b',
    onSurfaceVariant: '#434840',
    outline: '#737970',
    outlineVariant: '#c3c8be',
    primary: '#769471',
    primaryContainer: '#5f7c5b',
    onPrimary: '#ffffff',
    onPrimaryContainer: '#f7fff1',
    secondary: '#625e55',
    secondaryContainer: '#e8e2d6',
    tertiary: '#3f6072',
    tertiaryContainer: '#58798c',
  },
  radius: {
    md: 12,
    lg: 24,
    xl: 32,
    hero: 48,
    full: 9999,
  },
  shadow: {
    // Soft “lily pad” elevation tinted by brand color
    low: {
      shadowColor: '#769471',
      shadowOpacity: 0.08,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 12 },
      elevation: 6,
    },
    high: {
      shadowColor: '#769471',
      shadowOpacity: 0.14,
      shadowRadius: 40,
      shadowOffset: { width: 0, height: 16 },
      elevation: 10,
    },
    cta: {
      shadowColor: '#769471',
      shadowOpacity: 0.3,
      shadowRadius: 28,
      shadowOffset: { width: 0, height: 16 },
      elevation: 12,
    },
  },
} as const;

