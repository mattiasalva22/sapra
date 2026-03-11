/**
 * Sapra.AI Design System — Border Radius Tokens
 *
 * A soft, modern radius scale fitting AI SaaS aesthetics.
 * Components use md (8px) as default; cards use lg (12px).
 */

export const radius = {
  none:  '0px',
  xs:    '2px',
  sm:    '4px',
  md:    '8px',
  lg:    '12px',
  xl:    '16px',
  '2xl': '20px',
  '3xl': '24px',
  full:  '9999px',
} as const;

/** Semantic radius aliases */
export const radiusAlias = {
  button:      radius.md,    // 8px
  buttonSm:    radius.sm,    // 4px
  input:       radius.md,    // 8px
  card:        radius.xl,    // 16px
  cardSm:      radius.lg,    // 12px
  modal:       radius.xl,    // 16px
  tooltip:     radius.sm,    // 4px — changed from md for compact feel
  badge:       radius.full,  // pill
  badgeSquare: radius.sm,    // 4px — square badge variant
  avatar:      radius.full,  // circular
  dropdown:    radius.lg,    // 12px
  sidebar:     radius.lg,    // 12px (inner panels)
  toggle:      radius.full,  // pill track
  checkbox:    radius.sm,    // 4px
  tag:         radius.full,  // pill tag
} as const;

export type Radius      = typeof radius;
export type RadiusAlias = typeof radiusAlias;
export type RadiusKey   = keyof typeof radius;
