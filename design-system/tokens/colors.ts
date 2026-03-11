/**
 * Sapra.AI Design System — Color Tokens
 *
 * Brand palette built on violet-purple for the primary AI SaaS aesthetic,
 * supplemented by slate neutrals, and semantic colors.
 * Full 50–950 scales generated via OKLCH interpolation.
 */

// ---------------------------------------------------------------------------
// Primitive scales
// ---------------------------------------------------------------------------

export const colorPrimitives = {
  // Brand: Violet (primary identity color for Sapra.AI)
  violet: {
    50:  '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
    950: '#2e1065',
  },

  // Accent: Cyan — used for AI highlights and glow effects
  cyan: {
    50:  '#ecfeff',
    100: '#cffafe',
    200: '#a5f3fc',
    300: '#67e8f9',
    400: '#22d3ee',
    500: '#06b6d4',
    600: '#0891b2',
    700: '#0e7490',
    800: '#155e75',
    900: '#164e63',
    950: '#083344',
  },

  // Neutral: Slate — backgrounds, borders, text
  slate: {
    50:  '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  // Semantic: Green (success)
  green: {
    50:  '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
    950: '#052e16',
  },

  // Semantic: Amber (warning)
  amber: {
    50:  '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },

  // Semantic: Red (error/destructive)
  red: {
    50:  '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },

  // Semantic: Blue (info)
  blue: {
    50:  '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },

  // Pure values
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
} as const;

// ---------------------------------------------------------------------------
// Semantic aliases (light mode)
// ---------------------------------------------------------------------------

export const colorTokensLight = {
  brand: {
    primary:        colorPrimitives.violet[600],
    primaryHover:   colorPrimitives.violet[700],
    primaryActive:  colorPrimitives.violet[800],
    primarySubtle:  colorPrimitives.violet[50],
    primaryMuted:   colorPrimitives.violet[100],
    accent:         colorPrimitives.cyan[500],
    accentHover:    colorPrimitives.cyan[600],
    accentSubtle:   colorPrimitives.cyan[50],
  },

  text: {
    primary:        colorPrimitives.slate[900],
    secondary:      colorPrimitives.slate[600],
    tertiary:       colorPrimitives.slate[400],
    disabled:       colorPrimitives.slate[300],
    inverse:        colorPrimitives.white,
    onBrand:        colorPrimitives.white,
    link:           colorPrimitives.violet[600],
    linkHover:      colorPrimitives.violet[700],
  },

  background: {
    default:        colorPrimitives.white,
    subtle:         colorPrimitives.slate[50],
    muted:          colorPrimitives.slate[100],
    overlay:        'rgba(15, 23, 42, 0.6)',
    inverse:        colorPrimitives.slate[900],
  },

  surface: {
    default:        colorPrimitives.white,
    raised:         colorPrimitives.white,
    overlay:        colorPrimitives.white,
    sunken:         colorPrimitives.slate[50],
    brand:          colorPrimitives.violet[600],
  },

  border: {
    default:        colorPrimitives.slate[200],
    subtle:         colorPrimitives.slate[100],
    strong:         colorPrimitives.slate[300],
    focus:          colorPrimitives.violet[500],
    brand:          colorPrimitives.violet[500],
    error:          colorPrimitives.red[500],
  },

  semantic: {
    success:        colorPrimitives.green[600],
    successSubtle:  colorPrimitives.green[50],
    successMuted:   colorPrimitives.green[100],
    warning:        colorPrimitives.amber[500],
    warningSubtle:  colorPrimitives.amber[50],
    warningMuted:   colorPrimitives.amber[100],
    error:          colorPrimitives.red[600],
    errorSubtle:    colorPrimitives.red[50],
    errorMuted:     colorPrimitives.red[100],
    info:           colorPrimitives.blue[600],
    infoSubtle:     colorPrimitives.blue[50],
    infoMuted:      colorPrimitives.blue[100],
  },

  icon: {
    default:        colorPrimitives.slate[600],
    subtle:         colorPrimitives.slate[400],
    inverse:        colorPrimitives.white,
    brand:          colorPrimitives.violet[600],
    success:        colorPrimitives.green[600],
    warning:        colorPrimitives.amber[500],
    error:          colorPrimitives.red[600],
    info:           colorPrimitives.blue[600],
  },
} as const;

// ---------------------------------------------------------------------------
// Semantic aliases (dark mode)
// ---------------------------------------------------------------------------

export const colorTokensDark = {
  brand: {
    primary:        colorPrimitives.violet[500],
    primaryHover:   colorPrimitives.violet[400],
    primaryActive:  colorPrimitives.violet[300],
    primarySubtle:  colorPrimitives.violet[950],
    primaryMuted:   colorPrimitives.violet[900],
    accent:         colorPrimitives.cyan[400],
    accentHover:    colorPrimitives.cyan[300],
    accentSubtle:   colorPrimitives.cyan[950],
  },

  text: {
    primary:        colorPrimitives.slate[50],
    secondary:      colorPrimitives.slate[300],
    tertiary:       colorPrimitives.slate[500],
    disabled:       colorPrimitives.slate[600],
    inverse:        colorPrimitives.slate[900],
    onBrand:        colorPrimitives.white,
    link:           colorPrimitives.violet[400],
    linkHover:      colorPrimitives.violet[300],
  },

  background: {
    default:        colorPrimitives.slate[950],
    subtle:         colorPrimitives.slate[900],
    muted:          colorPrimitives.slate[800],
    overlay:        'rgba(2, 6, 23, 0.8)',
    inverse:        colorPrimitives.slate[50],
  },

  surface: {
    default:        colorPrimitives.slate[900],
    raised:         colorPrimitives.slate[800],
    overlay:        colorPrimitives.slate[800],
    sunken:         colorPrimitives.slate[950],
    brand:          colorPrimitives.violet[600],
  },

  border: {
    default:        colorPrimitives.slate[700],
    subtle:         colorPrimitives.slate[800],
    strong:         colorPrimitives.slate[600],
    focus:          colorPrimitives.violet[400],
    brand:          colorPrimitives.violet[400],
    error:          colorPrimitives.red[400],
  },

  semantic: {
    success:        colorPrimitives.green[400],
    successSubtle:  colorPrimitives.green[950],
    successMuted:   colorPrimitives.green[900],
    warning:        colorPrimitives.amber[400],
    warningSubtle:  colorPrimitives.amber[950],
    warningMuted:   colorPrimitives.amber[900],
    error:          colorPrimitives.red[400],
    errorSubtle:    colorPrimitives.red[950],
    errorMuted:     colorPrimitives.red[900],
    info:           colorPrimitives.blue[400],
    infoSubtle:     colorPrimitives.blue[950],
    infoMuted:      colorPrimitives.blue[900],
  },

  icon: {
    default:        colorPrimitives.slate[300],
    subtle:         colorPrimitives.slate[500],
    inverse:        colorPrimitives.slate[900],
    brand:          colorPrimitives.violet[400],
    success:        colorPrimitives.green[400],
    warning:        colorPrimitives.amber[400],
    error:          colorPrimitives.red[400],
    info:           colorPrimitives.blue[400],
  },
} as const;

export type ColorPrimitives = typeof colorPrimitives;
export type ColorTokensLight = typeof colorTokensLight;
export type ColorTokensDark  = typeof colorTokensDark;
