/**
 * Sapra.AI Design System — Spacing Tokens
 *
 * Base unit: 4px
 * Scale follows Tailwind-compatible naming with t-shirt + numeric keys.
 */

export const spacingBase = 4; // px

/** Spacing scale in pixels */
export const spacing = {
  0:    '0px',
  px:   '1px',
  0.5:  '2px',
  1:    '4px',
  1.5:  '6px',
  2:    '8px',
  2.5:  '10px',
  3:    '12px',
  3.5:  '14px',
  4:    '16px',
  5:    '20px',
  6:    '24px',
  7:    '28px',
  8:    '32px',
  9:    '36px',
  10:   '40px',
  11:   '44px',
  12:   '48px',
  14:   '56px',
  16:   '64px',
  20:   '80px',
  24:   '96px',
  28:   '112px',
  32:   '128px',
  36:   '144px',
  40:   '160px',
  44:   '176px',
  48:   '192px',
  52:   '208px',
  56:   '224px',
  60:   '240px',
  64:   '256px',
  72:   '288px',
  80:   '320px',
  96:   '384px',
} as const;

/** Semantic spacing aliases */
export const spacingAlias = {
  // Component internal padding
  componentXs:  spacing[1.5],  // 6px
  componentSm:  spacing[2],    // 8px
  componentMd:  spacing[3],    // 12px
  componentLg:  spacing[4],    // 16px
  componentXl:  spacing[6],    // 24px

  // Section / layout spacing
  sectionXs:    spacing[6],    // 24px
  sectionSm:    spacing[8],    // 32px
  sectionMd:    spacing[12],   // 48px
  sectionLg:    spacing[16],   // 64px
  sectionXl:    spacing[24],   // 96px

  // Gaps
  gapXs:        spacing[1],    // 4px
  gapSm:        spacing[2],    // 8px
  gapMd:        spacing[3],    // 12px
  gapLg:        spacing[4],    // 16px
  gapXl:        spacing[6],    // 24px
  gap2xl:       spacing[8],    // 32px

  // Insets (padding inside containers)
  insetXs:      spacing[2],    // 8px
  insetSm:      spacing[3],    // 12px
  insetMd:      spacing[4],    // 16px
  insetLg:      spacing[6],    // 24px
  insetXl:      spacing[8],    // 32px
} as const;

export type Spacing      = typeof spacing;
export type SpacingAlias = typeof spacingAlias;
export type SpacingKey   = keyof typeof spacing;
