import React from 'react';

export type AvatarSize    = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarVariant = 'circle' | 'square';
export type AvatarStatus  = 'online' | 'offline' | 'busy' | 'away';

export interface AvatarProps {
  /** Image source URL */
  src?:      string;
  /** Alt text for the image */
  alt?:      string;
  /** Fallback initials (1-2 characters) when no image */
  initials?: string;
  /** Avatar size */
  size?:     AvatarSize;
  /** Shape variant */
  variant?:  AvatarVariant;
  /** Status indicator */
  status?:   AvatarStatus;
  /** Custom fallback icon */
  fallbackIcon?: React.ReactNode;
  /** Additional styles */
  style?:    React.CSSProperties;
  /** Additional class name */
  className?: string;
}

export interface AvatarGroupProps {
  children:   React.ReactNode;
  /** Max avatars to show before "+N" */
  max?:       number;
  /** Size propagated to all Avatar children */
  size?:      AvatarSize;
  /** Overlap offset */
  spacing?:   number;
  style?:     React.CSSProperties;
}
