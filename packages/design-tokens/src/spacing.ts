export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
} as const;

export const radius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export const shadows = {
  none: 'none',
  xs: '0 1px 2px rgba(26, 23, 21, 0.05)',
  sm: '0 2px 6px rgba(26, 23, 21, 0.06)',
  md: '0 8px 24px rgba(26, 23, 21, 0.08)',
  lg: '0 16px 40px rgba(26, 23, 21, 0.12)',
  sticky: '0 -4px 16px rgba(26, 23, 21, 0.08)',
} as const;

export const zIndex = {
  base: 1,
  sticky: 20,
  header: 40,
  megaMenu: 45,
  backdrop: 60,
  drawer: 70,
  modal: 80,
  toast: 100,
} as const;

export const motion = {
  fast: '140ms',
  normal: '240ms',
  slow: '380ms',
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const;
