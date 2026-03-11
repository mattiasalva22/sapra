import React from 'react';

export type BadgeVariant = 'solid' | 'subtle' | 'outline';
export type BadgeColor   = 'brand' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
export type BadgeSize    = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  /** Content of the badge */
  children: React.ReactNode;
  /** Visual style */
  variant?: BadgeVariant;
  /** Color scheme */
  color?: BadgeColor;
  /** Size */
  size?: BadgeSize;
  /** Dot indicator instead of text */
  dot?: boolean;
  /** Left icon */
  leftIcon?: React.ReactNode;
  /** Additional class name */
  className?: string;
  /** Additional styles */
  style?: React.CSSProperties;
}
