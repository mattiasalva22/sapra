/**
 * Sapra.AI Design System — Typography Tokens
 *
 * Font: Inter (primary) + JetBrains Mono (code/monospace)
 * Type scale built on a 1.25 (Major Third) modular scale
 * anchored at 16px base, with manual adjustments for readability.
 */

// ---------------------------------------------------------------------------
// Font Families
// ---------------------------------------------------------------------------

export const fontFamily = {
  sans:  '"Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono:  '"JetBrains Mono", "Fira Code", "Cascadia Code", "Courier New", monospace',
  serif: '"Georgia", "Times New Roman", serif', // reserved, rarely used
} as const;

// ---------------------------------------------------------------------------
// Font Sizes (px) — 1.25 modular scale from 11px
// ---------------------------------------------------------------------------

export const fontSize = {
  '2xs':  '11px',  // 11
  xs:     '12px',  // 12
  sm:     '14px',  // 14
  md:     '16px',  // 16 — base
  lg:     '18px',  // 18
  xl:     '20px',  // 20
  '2xl':  '24px',  // 24
  '3xl':  '30px',  // 30
  '4xl':  '36px',  // 36
  '5xl':  '48px',  // 48
  '6xl':  '60px',  // 60
  '7xl':  '72px',  // 72
} as const;

// ---------------------------------------------------------------------------
// Font Weights
// ---------------------------------------------------------------------------

export const fontWeight = {
  regular:   '400',
  medium:    '500',
  semibold:  '600',
  bold:      '700',
  extrabold: '800',
} as const;

// ---------------------------------------------------------------------------
// Line Heights
// ---------------------------------------------------------------------------

export const lineHeight = {
  none:     '1',
  tight:    '1.25',
  snug:     '1.375',
  normal:   '1.5',
  relaxed:  '1.625',
  loose:    '2',
} as const;

// ---------------------------------------------------------------------------
// Letter Spacing
// ---------------------------------------------------------------------------

export const letterSpacing = {
  tighter: '-0.05em',
  tight:   '-0.025em',
  normal:  '0em',
  wide:    '0.025em',
  wider:   '0.05em',
  widest:  '0.1em',
} as const;

// ---------------------------------------------------------------------------
// Named Type Scale
// ---------------------------------------------------------------------------

export interface TypeStyle {
  fontFamily:    string;
  fontSize:      string;
  fontWeight:    string;
  lineHeight:    string;
  letterSpacing: string;
}

export const typeScale: Record<string, TypeStyle> = {
  display: {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize['5xl'],  // 48px
    fontWeight:    fontWeight.bold,
    lineHeight:    lineHeight.tight,
    letterSpacing: letterSpacing.tighter,
  },
  'heading-xl': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize['4xl'],  // 36px
    fontWeight:    fontWeight.bold,
    lineHeight:    lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  'heading-lg': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize['3xl'],  // 30px
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.snug,
    letterSpacing: letterSpacing.tight,
  },
  'heading-md': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize['2xl'],  // 24px
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  'heading-sm': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.xl,      // 20px
    fontWeight:    fontWeight.semibold,
    lineHeight:    lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  'body-lg': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.lg,      // 18px
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.relaxed,
    letterSpacing: letterSpacing.normal,
  },
  'body-md': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.md,      // 16px
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  'body-sm': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.sm,      // 14px
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  caption: {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.xs,      // 12px
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  label: {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.sm,      // 14px
    fontWeight:    fontWeight.medium,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  'label-sm': {
    fontFamily:    fontFamily.sans,
    fontSize:      fontSize.xs,      // 12px
    fontWeight:    fontWeight.medium,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  code: {
    fontFamily:    fontFamily.mono,
    fontSize:      fontSize.sm,      // 14px
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.relaxed,
    letterSpacing: letterSpacing.normal,
  },
  'code-sm': {
    fontFamily:    fontFamily.mono,
    fontSize:      fontSize.xs,      // 12px
    fontWeight:    fontWeight.regular,
    lineHeight:    lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
} as const;

export type FontFamily    = typeof fontFamily;
export type FontSize      = typeof fontSize;
export type FontWeight    = typeof fontWeight;
export type LineHeight    = typeof lineHeight;
export type LetterSpacing = typeof letterSpacing;
export type TypeScaleKey  = keyof typeof typeScale;
