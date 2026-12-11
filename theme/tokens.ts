export const colors = {
  primary: '#5B3DF5',
  primarySoft: '#F3EEFF',
  accent: '#FFB020',
  background: '#F4F5FB',
  text: '#14142B',
  secondaryText: '#5E5E78',
  card: '#FFFFFF',
  border: '#E2E4F0',
  muted: '#ECEEF8',
  success: '#15803D',
  successSoft: '#DCFCE7',
  warning: '#B45309',
  warningSoft: '#FEF3C7',
  error: '#BA1A1A',
  errorSoft: '#FFEDEA',
  tileViolet: '#EDE9FE',
  tileAmber: '#FEF3C7',
  tileMint: '#D1FAE5',
  tileRose: '#FFE4E6',
  tileSky: '#E0F2FE',
  tilePeach: '#FFEDD5',
} as const;

export const radii = {
  card: 18,
  hero: 24,
  pill: 999,
  input: 14,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  page: 20,
} as const;

export const shadow = {
  card: {
    shadowColor: colors.text,
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  hero: {
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
};

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
} as const;
