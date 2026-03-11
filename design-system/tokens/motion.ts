/**
 * Sapra.AI Design System — Motion Tokens
 *
 * Duration and easing tokens for animations and transitions.
 * Respect prefers-reduced-motion by using near-instant durations
 * when the media query fires (handled in CSS variables).
 */

// ---------------------------------------------------------------------------
// Durations
// ---------------------------------------------------------------------------

export const duration = {
  instant:  '0ms',
  faster:   '75ms',
  fast:     '100ms',
  normal:   '150ms',
  moderate: '200ms',
  slow:     '300ms',
  slower:   '400ms',
  lazy:     '500ms',
  crawl:    '700ms',
} as const;

// ---------------------------------------------------------------------------
// Easing curves
// ---------------------------------------------------------------------------

export const easing = {
  // Standard
  linear:        'linear',
  easeIn:        'cubic-bezier(0.4, 0, 1, 1)',
  easeOut:       'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut:     'cubic-bezier(0.4, 0, 0.2, 1)',

  // Expressive — used for entrances, attention-grabbers
  spring:        'cubic-bezier(0.34, 1.56, 0.64, 1)',   // overshoot bounce
  springGentle:  'cubic-bezier(0.22, 1, 0.36, 1)',       // gentle ease-out spring
  anticipate:    'cubic-bezier(0.36, 0, 0.66, -0.56)',   // pull back before moving

  // UI specific
  enter:         'cubic-bezier(0, 0, 0.2, 1)',   // elements entering the screen
  exit:          'cubic-bezier(0.4, 0, 1, 1)',   // elements leaving the screen
} as const;

// ---------------------------------------------------------------------------
// Semantic transition presets
// ---------------------------------------------------------------------------

export const transition = {
  // General purpose
  default:     `all ${duration.normal} ${easing.easeInOut}`,
  fast:        `all ${duration.fast} ${easing.easeInOut}`,
  slow:        `all ${duration.slow} ${easing.easeInOut}`,

  // Specific property transitions (more performant)
  colors:      `color ${duration.normal} ${easing.easeInOut}, background-color ${duration.normal} ${easing.easeInOut}, border-color ${duration.normal} ${easing.easeInOut}, fill ${duration.normal} ${easing.easeInOut}`,
  opacity:     `opacity ${duration.normal} ${easing.easeInOut}`,
  shadow:      `box-shadow ${duration.normal} ${easing.easeInOut}`,
  transform:   `transform ${duration.moderate} ${easing.springGentle}`,

  // Enter / exit animations
  fadeIn:      `opacity ${duration.moderate} ${easing.enter}`,
  fadeOut:     `opacity ${duration.fast} ${easing.exit}`,
  slideUp:     `transform ${duration.moderate} ${easing.enter}, opacity ${duration.moderate} ${easing.enter}`,
  slideDown:   `transform ${duration.moderate} ${easing.exit}, opacity ${duration.fast} ${easing.exit}`,
  scaleIn:     `transform ${duration.moderate} ${easing.spring}, opacity ${duration.fast} ${easing.enter}`,
} as const;

// ---------------------------------------------------------------------------
// Animation keyframe definitions (referenced by CSS)
// ---------------------------------------------------------------------------

export const keyframeNames = {
  fadeIn:      'sapra-fade-in',
  fadeOut:     'sapra-fade-out',
  slideUpIn:   'sapra-slide-up-in',
  slideDownIn: 'sapra-slide-down-in',
  scaleIn:     'sapra-scale-in',
  spin:        'sapra-spin',
  pulse:       'sapra-pulse',
  shimmer:     'sapra-shimmer',
} as const;

export type Duration        = typeof duration;
export type Easing          = typeof easing;
export type Transition      = typeof transition;
export type KeyframeNames   = typeof keyframeNames;
