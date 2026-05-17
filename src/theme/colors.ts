export const Colors = {
  // Backgrounds
  bg: {
    primary: '#0a0e1a',
    secondary: '#0f1629',
    card: '#131929',
    cardHover: '#1a2235',
    overlay: 'rgba(10, 14, 26, 0.95)',
  },

  // Brand - Gold Palette
  gold: {
    primary: '#F5A623',
    light: '#FFD700',
    bright: '#FFED80',
    dark: '#C4841A',
    muted: 'rgba(245, 166, 35, 0.15)',
    border: 'rgba(245, 166, 35, 0.3)',
    glow: 'rgba(245, 166, 35, 0.08)',
  },

  // Accent
  green: {
    primary: '#00C896',
    light: '#00E5A8',
    muted: 'rgba(0, 200, 150, 0.15)',
    border: 'rgba(0, 200, 150, 0.3)',
  },
  red: {
    primary: '#FF4D6A',
    muted: 'rgba(255, 77, 106, 0.15)',
  },
  blue: {
    primary: '#4A9EFF',
    muted: 'rgba(74, 158, 255, 0.15)',
    border: 'rgba(74, 158, 255, 0.3)',
  },

  // Text
  text: {
    primary: '#FFFFFF',
    secondary: '#A8B2C8',
    muted: '#5C6B88',
    gold: '#F5A623',
    green: '#00C896',
  },

  // Borders
  border: {
    primary: 'rgba(255, 255, 255, 0.08)',
    gold: 'rgba(245, 166, 35, 0.25)',
    subtle: 'rgba(255, 255, 255, 0.04)',
  },

  // Gradients
  gradient: {
    gold: ['#F5A623', '#C4841A'] as const,
    dark: ['#0a0e1a', '#0f1629'] as const,
    card: ['#131929', '#0f1629'] as const,
    hero: ['#0a0e1a', '#0d1524', '#0a0e1a'] as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const Typography = {
  hero: { fontSize: 56, fontWeight: '800' as const, lineHeight: 64 },
  h1: { fontSize: 40, fontWeight: '700' as const, lineHeight: 48 },
  h2: { fontSize: 32, fontWeight: '700' as const, lineHeight: 40 },
  h3: { fontSize: 24, fontWeight: '600' as const, lineHeight: 32 },
  h4: { fontSize: 20, fontWeight: '600' as const, lineHeight: 28 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  small: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  xs: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
  label: { fontSize: 13, fontWeight: '600' as const, lineHeight: 18, letterSpacing: 1.2 },
};

export const Radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadow = {
  gold: {
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },
};
