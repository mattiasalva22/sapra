import React from 'react';

export type CardVariant  = 'elevated' | 'outlined' | 'filled' | 'ghost';
export type CardPadding  = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface CardProps {
  children: React.ReactNode;
  /** Visual style */
  variant?:     CardVariant;
  /** Internal padding */
  padding?:     CardPadding;
  /** Make the card interactive (hover + active states) */
  interactive?: boolean;
  /** Stretch to full width */
  fullWidth?:   boolean;
  /** Additional styles */
  style?:       React.CSSProperties;
  /** Additional class name */
  className?:   string;
  /** Click handler (requires interactive to be meaningful) */
  onClick?:     (e: React.MouseEvent<HTMLDivElement>) => void;
  /** HTML element role */
  role?:        string;
  /** aria-label */
  'aria-label'?: string;
  /** tab index for keyboard navigation */
  tabIndex?:    number;
}

export interface CardHeaderProps {
  children:   React.ReactNode;
  style?:     React.CSSProperties;
  className?: string;
}

export interface CardBodyProps {
  children:   React.ReactNode;
  style?:     React.CSSProperties;
  className?: string;
}

export interface CardFooterProps {
  children:   React.ReactNode;
  style?:     React.CSSProperties;
  className?: string;
  /** Alignment of footer content */
  align?: 'left' | 'center' | 'right' | 'space-between';
}
