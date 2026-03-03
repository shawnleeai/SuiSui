/**
 * iOS Design System - Sprout Theme
 * iOS风格设计系统 - 萌芽主题
 */

// ==================== iOS Colors ====================
export const iOSColors = {
  // System Colors
  blue: '#007AFF',
  green: '#34C759',
  indigo: '#5856D6',
  orange: '#FF9500',
  pink: '#FF2D55',
  purple: '#AF52DE',
  red: '#FF3B30',
  teal: '#5AC8FA',
  yellow: '#FFCC00',
  
  // Sprout Theme
  sprout: {
    primary: '#34C759',
    light: '#A8E6CF',
    soft: '#E8F5E9',
    dark: '#248A3D',
  },
  
  // Grays
  gray: '#8E8E93',
  gray2: '#AEAEB2',
  gray3: '#C7C7CC',
  gray4: '#D1D1D6',
  gray5: '#E5E5EA',
  gray6: '#F2F2F7',
  
  // Backgrounds
  bg: '#F2F2F7',
  bgSecondary: '#FFFFFF',
  bgTertiary: '#E5E5EA',
  
  // Labels
  label: '#000000',
  labelSecondary: '#3C3C43',
  labelTertiary: '#3C3C4399',
  labelQuaternary: '#3C3C434D',
} as const;

// ==================== iOS Typography ====================
export const iOSTypography = {
  // Large Titles
  largeTitle: {
    size: '34px',
    weight: 700,
    lineHeight: '41px',
    letterSpacing: '-0.01em',
  },
  title1: {
    size: '28px',
    weight: 700,
    lineHeight: '34px',
    letterSpacing: '-0.01em',
  },
  title2: {
    size: '22px',
    weight: 700,
    lineHeight: '28px',
    letterSpacing: '-0.01em',
  },
  title3: {
    size: '20px',
    weight: 600,
    lineHeight: '25px',
    letterSpacing: '-0.01em',
  },
  
  // Body
  headline: {
    size: '17px',
    weight: 600,
    lineHeight: '22px',
  },
  body: {
    size: '17px',
    weight: 400,
    lineHeight: '22px',
  },
  callout: {
    size: '16px',
    weight: 400,
    lineHeight: '21px',
  },
  subhead: {
    size: '15px',
    weight: 400,
    lineHeight: '20px',
  },
  footnote: {
    size: '13px',
    weight: 400,
    lineHeight: '18px',
  },
  caption1: {
    size: '12px',
    weight: 400,
    lineHeight: '16px',
  },
  caption2: {
    size: '11px',
    weight: 400,
    lineHeight: '13px',
  },
} as const;

// ==================== iOS Spacing ====================
export const iOSSpacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
} as const;

// ==================== iOS Border Radius ====================
export const iOSRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  xxl: '24px',
  full: '9999px',
} as const;

// ==================== iOS Shadows ====================
export const iOSShadows = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
  md: '0 4px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 8px 24px rgba(0, 0, 0, 0.12)',
  button: '0 4px 20px rgba(52, 199, 89, 0.4)',
} as const;

// ==================== iOS Animations ====================
export const iOSAnimations = {
  duration: {
    fast: '0.2s',
    normal: '0.3s',
    slow: '0.4s',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    ios: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  },
} as const;

// ==================== Component Styles ====================
export const iOSComponents = {
  button: {
    primary: 'bg-[var(--sprout-primary)] text-white font-semibold text-[17px] px-5 py-3 rounded-[10px] active:scale-[0.96] active:bg-[#248A3D] transition-all',
    secondary: 'bg-[var(--ios-gray5)] text-[var(--sprout-primary)] font-semibold text-[17px] px-5 py-3 rounded-[10px] active:scale-[0.96] active:bg-[var(--ios-gray4)] transition-all',
    ghost: 'bg-transparent text-[var(--ios-blue)] font-regular text-[17px] px-4 py-2',
  },
  card: {
    default: 'bg-[var(--ios-bg-secondary)] rounded-[16px] shadow-sm',
    elevated: 'bg-[var(--ios-bg-secondary)] rounded-[16px] shadow-md',
  },
  input: {
    default: 'w-full bg-[var(--ios-bg-secondary)] border border-[var(--ios-gray4)] rounded-[10px] px-4 py-3 text-[17px] focus:border-[var(--sprout-primary)] focus:ring-2 focus:ring-[var(--sprout-primary)]/20 outline-none transition-all',
  },
  list: {
    container: 'bg-[var(--ios-bg-secondary)] rounded-[12px] overflow-hidden',
    item: 'px-4 py-3 border-b border-[var(--ios-gray5)] last:border-b-0',
  },
} as const;

// ==================== Gradient Helpers ====================
export const iOSGradients = {
  sprout: 'linear-gradient(135deg, #A8E6CF 0%, #81C784 100%)',
  sproutSoft: 'linear-gradient(180deg, #E8F5E9 0%, #F1F8E9 100%)',
  status: {
    hunger: 'linear-gradient(90deg, #FF3B30, #FF9500)',
    energy: 'linear-gradient(90deg, #007AFF, #5AC8FA)',
    mood: 'linear-gradient(90deg, #FF2D55, #AF52DE)',
    health: 'linear-gradient(90deg, #34C759, #30D158)',
  },
} as const;

// ==================== Utility Functions ====================
export function withAlpha(color: string, alpha: number): string {
  if (color.startsWith('#')) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return color;
}

export function getStaggerDelay(index: number, baseDelay = 0.05): string {
  return `${baseDelay * index}s`;
}
