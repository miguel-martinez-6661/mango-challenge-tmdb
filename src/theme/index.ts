export const colors = {
  background: '#0E0E12',
  surface: '#1A1A22',
  text: '#F4F1EA',
  textMuted: '#B7B3A8',
  accent: '#E3A008',
  border: '#2C2C36',
  danger: '#E5484D',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const typography = {
  title: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  },
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 16,
} as const;
