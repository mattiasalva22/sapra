/**
 * Sapra.AI Design System — Shadow Tokens
 *
 * Multi-layer shadow system for realistic depth.
 * Dark mode shadows use higher opacity since dark surfaces need more contrast.
 * Glow shadows use brand violet to highlight interactive elements.
 */

export const shadows = {
  // Elevation shadows (light mode)
  none:   'none',
  xs:     '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm:     '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md:     '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg:     '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl:     '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  '2xl':  '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner:  'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
} as const;

export const shadowsDark = {
  none:   'none',
  xs:     '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
  sm:     '0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px -1px rgba(0, 0, 0, 0.4)',
  md:     '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)',
  lg:     '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.4)',
  xl:     '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.4)',
  '2xl':  '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
  inner:  'inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)',
} as const;

/** Brand glow effects (used on focus rings, active states, AI feature highlights) */
export const glowShadows = {
  brandSm:  '0 0 0 3px rgba(139, 92, 246, 0.25)',   // violet-500 at 25%
  brandMd:  '0 0 0 4px rgba(139, 92, 246, 0.3)',
  brandLg:  '0 0 12px rgba(139, 92, 246, 0.4)',
  cyanSm:   '0 0 0 3px rgba(6, 182, 212, 0.25)',     // cyan-500 at 25%
  cyanMd:   '0 0 8px rgba(6, 182, 212, 0.35)',
  errorSm:  '0 0 0 3px rgba(239, 68, 68, 0.25)',     // red-500 at 25%
  successSm:'0 0 0 3px rgba(34, 197, 94, 0.25)',     // green-500 at 25%
} as const;

/** Semantic aliases */
export const shadowAlias = {
  card:       shadows.md,
  cardHover:  shadows.lg,
  modal:      shadows['2xl'],
  dropdown:   shadows.lg,
  tooltip:    shadows.sm,
  button:     shadows.xs,
  input:      'none',
  inputFocus: glowShadows.brandSm,
  inputError: glowShadows.errorSm,
} as const;

export type Shadows      = typeof shadows;
export type ShadowsDark  = typeof shadowsDark;
export type GlowShadows  = typeof glowShadows;
export type ShadowAlias  = typeof shadowAlias;
