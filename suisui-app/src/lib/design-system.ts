/**
 * 岁岁 SuiSui 设计系统
 * 统一管理颜色、间距、字体等设计规范
 */

// ==================== 颜色系统 ====================
export const colors = {
  // 主色调
  primary: {
    light: '#FFB347',
    DEFAULT: '#FF9F40',
    dark: '#E68A3A',
  },

  // 辅助色
  secondary: {
    light: '#9DE8D4',
    DEFAULT: '#7FD8BE',
    dark: '#6BC4AB',
  },

  // 强调色
  accent: {
    light: '#89B5E0',
    DEFAULT: '#6C9BCF',
    dark: '#5A89B8',
  },

  // 状态色
  success: '#7FD8BE',
  warning: '#FF9F40',
  danger: '#FF6B6B',
  error: '#FF4444',

  // 背景色
  background: '#FAFAF5',
  surface: '#FFFFFF',
  surfaceSecondary: '#F5F5F0',

  // 文字色
  text: {
    primary: '#2D3436',
    secondary: '#636E72',
    tertiary: '#B2BEC3',
    disabled: '#D1D8DD',
  },

  // 灵宠色
  pet: {
    body: '#FFE4C4',
    bodyDark: '#FFD4A3',
    belly: '#FFF5E6',
    blush: '#FFB6C1',
    nose: '#FF9F40',
  },
} as const;

export type Color = keyof typeof colors;

// ==================== 间距系统 ====================
export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '0.75rem',   // 12px
  lg: '1rem',      // 16px
  xl: '1.5rem',    // 24px
  '2xl': '2rem',   // 32px
  '3xl': '3rem',   // 48px
} as const;

// ==================== 圆角系统 ====================
export const borderRadius = {
  sm: '0.375rem',  // 6px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.25rem', // 20px
  full: '9999px',
} as const;

// ==================== 阴影系统 ====================
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 2px 16px rgba(0, 0, 0, 0.04)',
  md: '0 4px 20px rgba(0, 0, 0, 0.08)',
  lg: '0 8px 30px rgba(0, 0, 0, 0.12)',
  xl: '0 16px 48px rgba(0, 0, 0, 0.16)',
} as const;

// ==================== 字体系统 ====================
export const fontSize = {
  xs: ['0.625rem', { lineHeight: '0.75rem' }],   // 10px
  sm: ['0.75rem', { lineHeight: '1rem' }],       // 12px
  base: ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
  md: ['1rem', { lineHeight: '1.5rem' }],        // 16px
  lg: ['1.125rem', { lineHeight: '1.75rem' }],   // 18px
  xl: ['1.25rem', { lineHeight: '1.75rem' }],    // 20px
  '2xl': ['1.5rem', { lineHeight: '2rem' }],     // 24px
  '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
} as const;

export const fontWeight = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

// ==================== 动画系统 ====================
export const transitions = {
  fast: { duration: 0.15, ease: [0.4, 0, 0.2, 1] },
  DEFAULT: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
  slow: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
  spring: { type: "spring", stiffness: 500, damping: 30 },
} as const;

// 动画类名映射
export const animations = {
  float: 'animate-float',
  bounce: 'animate-bounce-pet',
  wiggle: 'animate-wiggle',
  shake: 'animate-shake',
  breathe: 'animate-breathe',
  pulse: 'animate-pulse-glow',
  blink: 'animate-blink',
} as const;

// ==================== 常用样式组合 ====================
export const cardStyle = {
  className: 'bg-white rounded-2xl shadow-sm',
  style: { boxShadow: shadows.DEFAULT },
} as const;

export const buttonStyles = {
  primary: 'bg-gradient-to-r from-[#FF9F40] to-[#FFB347] text-white shadow-md',
  secondary: 'bg-[#7FD8BE] text-white',
  danger: 'bg-[#FF6B6B] text-white',
  outline: 'border border-gray-200 text-[#2D3436]',
  ghost: 'bg-gray-50 text-[#2D3436]',
} as const;

export const inputStyle = 'bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#FF9F40]/30 transition-all';

// ==================== 渐变 ====================
export const gradients = {
  primary: 'from-[#FF9F40] to-[#FFB347]',
  secondary: 'from-[#7FD8BE]/20 to-[#6C9BCF]/20',
  danger: 'from-[#FF6B6B] to-[#FF4444]',
} as const;

// ==================== 工具函数 ====================
/**
 * 获取颜色值（带透明度）
 */
export function withOpacity(color: string, opacity: number): string {
  // 简单实现，假设颜色是十六进制格式
  return `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
}

/**
 * 判断颜色的对比度，返回适当的文本颜色
 */
export function getContrastColor(_backgroundColor: string): string {
  // 简化版实现
  return '#FFFFFF';
}

/**
 * 延迟工具
 */
export const delays = {
  fast: 0.1,
  DEFAULT: 0.2,
  slow: 0.3,
  stagger: 0.08,
} as const;

/**
 * 获取动画延迟
 */
export function getStaggerDelay(index: number, baseDelay = 0.2): number {
  return baseDelay + index * delays.stagger;
}
