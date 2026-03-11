import React from 'react';
import type { BadgeProps, BadgeVariant, BadgeColor, BadgeSize } from './Badge.types';

// ---------------------------------------------------------------------------
// Style maps
// ---------------------------------------------------------------------------

type ColorConfig = { solid: React.CSSProperties; subtle: React.CSSProperties; outline: React.CSSProperties };

const colorMap: Record<BadgeColor, ColorConfig> = {
  brand: {
    solid:   { backgroundColor: 'var(--color-brand-primary)',  color: 'var(--color-text-on-brand)',  borderColor: 'var(--color-brand-primary)' },
    subtle:  { backgroundColor: 'var(--color-brand-primary-muted)', color: 'var(--color-brand-primary)', borderColor: 'transparent' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-brand-primary)', borderColor: 'var(--color-brand-primary)' },
  },
  success: {
    solid:   { backgroundColor: 'var(--color-success)',        color: '#fff',                         borderColor: 'var(--color-success)' },
    subtle:  { backgroundColor: 'var(--color-success-muted)',  color: 'var(--color-success)',          borderColor: 'transparent' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-success)',  borderColor: 'var(--color-success)' },
  },
  warning: {
    solid:   { backgroundColor: 'var(--color-warning)',        color: '#fff',                         borderColor: 'var(--color-warning)' },
    subtle:  { backgroundColor: 'var(--color-warning-muted)',  color: 'var(--color-warning)',          borderColor: 'transparent' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-warning)',  borderColor: 'var(--color-warning)' },
  },
  error: {
    solid:   { backgroundColor: 'var(--color-error)',          color: '#fff',                         borderColor: 'var(--color-error)' },
    subtle:  { backgroundColor: 'var(--color-error-muted)',    color: 'var(--color-error)',            borderColor: 'transparent' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-error)',    borderColor: 'var(--color-error)' },
  },
  info: {
    solid:   { backgroundColor: 'var(--color-info)',           color: '#fff',                         borderColor: 'var(--color-info)' },
    subtle:  { backgroundColor: 'var(--color-info-muted)',     color: 'var(--color-info)',             borderColor: 'transparent' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-info)',     borderColor: 'var(--color-info)' },
  },
  neutral: {
    solid:   { backgroundColor: 'var(--color-text-secondary)', color: '#fff',                         borderColor: 'var(--color-text-secondary)' },
    subtle:  { backgroundColor: 'var(--color-bg-muted)',       color: 'var(--color-text-secondary)',   borderColor: 'transparent' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-text-secondary)', borderColor: 'var(--color-border-strong)' },
  },
};

const sizeMap: Record<BadgeSize, React.CSSProperties> = {
  sm: { fontSize: 'var(--font-size-2xs)', padding: '1px var(--space-1-5)', gap: 'var(--space-1)', height: '18px' },
  md: { fontSize: 'var(--font-size-xs)',  padding: '2px var(--space-2)',   gap: 'var(--space-1)', height: '22px' },
  lg: { fontSize: 'var(--font-size-sm)',  padding: 'var(--space-1) var(--space-2-5)', gap: 'var(--space-1)', height: '26px' },
};

// ---------------------------------------------------------------------------
// Badge component
// ---------------------------------------------------------------------------

export function Badge({
  children,
  variant  = 'subtle',
  color    = 'brand',
  size     = 'md',
  dot      = false,
  leftIcon,
  className,
  style,
}: BadgeProps): React.ReactElement {
  const colorStyle = colorMap[color][variant];
  const sizeStyle  = sizeMap[size];

  const badgeStyle: React.CSSProperties = {
    display:        'inline-flex',
    alignItems:     'center',
    justifyContent: 'center',
    borderRadius:   'var(--radius-full)',
    border:         '1px solid transparent',
    fontFamily:     'var(--font-sans)',
    fontWeight:     'var(--font-weight-medium)',
    lineHeight:     'var(--line-height-none)',
    whiteSpace:     'nowrap',
    userSelect:     'none',
    ...sizeStyle,
    ...colorStyle,
    ...style,
  };

  if (dot) {
    return (
      <span
        role="status"
        style={{
          ...badgeStyle,
          width:   size === 'sm' ? '8px' : size === 'md' ? '10px' : '12px',
          height:  size === 'sm' ? '8px' : size === 'md' ? '10px' : '12px',
          padding: 0,
          borderRadius: 'var(--radius-full)',
        }}
        className={className}
        aria-label="status indicator"
      />
    );
  }

  return (
    <span style={badgeStyle} className={className}>
      {leftIcon && (
        <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          {leftIcon}
        </span>
      )}
      {children}
    </span>
  );
}

export default Badge;
