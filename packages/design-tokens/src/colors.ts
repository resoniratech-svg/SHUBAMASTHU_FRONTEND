export const colors = {
  brand: {
    primary: '#8B2635', // Deep garnet maroon
    primaryHover: '#6F1D29',
    primaryLight: '#F9EEF0',
    secondary: '#C98A2C', // Antique saffron gold
    secondaryHover: '#A8711F',
    secondaryLight: '#FCF5E8',
    accent: '#1E5F5C', // Heritage teal
    accentLight: '#E8F3F2',
  },
  neutral: {
    white: '#FFFFFF',
    ivory: '#FAF8F5',
    background: '#FAF8F5',
    surface: '#FFFFFF',
    surfaceMuted: '#F3EFEA',
    surfaceSubtle: '#EFEAE2',
    border: '#E5DDD3',
    borderStrong: '#CFC4B7',
    text: '#1A1715',
    textSecondary: '#4E463F',
    textMuted: '#736A61',
    textInverse: '#FFFFFF',
  },
  semantic: {
    success: '#15803D',
    successLight: '#ECFDF3',
    warning: '#B45309',
    warningLight: '#FFFBEB',
    error: '#B91C1C',
    errorLight: '#FEF2F2',
    info: '#1D4ED8',
    infoLight: '#EFF6FF',
  },
} as const;
