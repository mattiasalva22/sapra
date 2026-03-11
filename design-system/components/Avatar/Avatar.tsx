import React from 'react';
import type { AvatarProps, AvatarGroupProps, AvatarSize, AvatarStatus } from './Avatar.types';

// ---------------------------------------------------------------------------
// Size map
// ---------------------------------------------------------------------------

const sizeMap: Record<AvatarSize, { size: string; font: string; statusSize: string; statusOffset: string }> = {
  xs:  { size: '24px', font: 'var(--font-size-2xs)', statusSize: '6px',  statusOffset: '0px' },
  sm:  { size: '32px', font: 'var(--font-size-xs)',  statusSize: '8px',  statusOffset: '0px' },
  md:  { size: '40px', font: 'var(--font-size-sm)',  statusSize: '10px', statusOffset: '1px' },
  lg:  { size: '48px', font: 'var(--font-size-md)',  statusSize: '12px', statusOffset: '1px' },
  xl:  { size: '56px', font: 'var(--font-size-lg)',  statusSize: '14px', statusOffset: '2px' },
  '2xl': { size: '72px', font: 'var(--font-size-xl)', statusSize: '16px', statusOffset: '2px' },
};

const statusColorMap: Record<AvatarStatus, string> = {
  online:  'var(--color-success)',
  offline: 'var(--color-text-tertiary)',
  busy:    'var(--color-error)',
  away:    'var(--color-warning)',
};

// ---------------------------------------------------------------------------
// Default user icon
// ---------------------------------------------------------------------------

function UserIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-5 0-8 2.5-8 4v1h16v-1c0-1.5-3-4-8-4z" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Avatar
// ---------------------------------------------------------------------------

export function Avatar({
  src,
  alt        = '',
  initials,
  size       = 'md',
  variant    = 'circle',
  status,
  fallbackIcon,
  style,
  className,
}: AvatarProps): React.ReactElement {
  const [imgError, setImgError] = React.useState(false);
  const { size: sizePx, font, statusSize, statusOffset } = sizeMap[size];
  const sizeNum = parseInt(sizePx, 10);

  const borderRadius = variant === 'circle' ? 'var(--radius-full)' : 'var(--radius-lg)';

  const containerStyle: React.CSSProperties = {
    position:       'relative',
    display:        'inline-flex',
    flexShrink:     0,
    width:          sizePx,
    height:         sizePx,
    ...style,
  };

  const avatarStyle: React.CSSProperties = {
    width:          sizePx,
    height:         sizePx,
    borderRadius,
    overflow:       'hidden',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    backgroundColor: 'var(--color-brand-primary-muted)',
    color:          'var(--color-brand-primary)',
    fontSize:       font,
    fontFamily:     'var(--font-sans)',
    fontWeight:     'var(--font-weight-semibold)',
    userSelect:     'none',
    flexShrink:     0,
    border:         '2px solid var(--color-surface-default)',
  };

  const showImage   = src && !imgError;
  const showInitials = !showImage && initials;
  const showIcon    = !showImage && !showInitials;

  return (
    <div style={containerStyle} className={className}>
      <div style={avatarStyle} role="img" aria-label={alt || initials || 'avatar'}>
        {showImage && (
          <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
        {showInitials && (
          <span aria-hidden="true">{initials.slice(0, 2).toUpperCase()}</span>
        )}
        {showIcon && (
          fallbackIcon ?? <UserIcon size={sizeNum * 0.55} />
        )}
      </div>

      {status && (
        <span
          aria-label={`Status: ${status}`}
          style={{
            position:        'absolute',
            bottom:          statusOffset,
            right:           statusOffset,
            width:           statusSize,
            height:          statusSize,
            borderRadius:    'var(--radius-full)',
            backgroundColor: statusColorMap[status],
            border:          '2px solid var(--color-surface-default)',
            flexShrink:      0,
          }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// AvatarGroup
// ---------------------------------------------------------------------------

export function AvatarGroup({
  children,
  max     = 4,
  size    = 'md',
  spacing = -8,
  style,
}: AvatarGroupProps): React.ReactElement {
  const childArray = React.Children.toArray(children);
  const visible    = childArray.slice(0, max);
  const overflow   = childArray.length - max;

  const { size: sizePx, font } = sizeMap[size];

  return (
    <div
      style={{
        display:    'flex',
        alignItems: 'center',
        ...style,
      }}
      role="group"
      aria-label={`${childArray.length} avatars`}
    >
      {visible.map((child, i) => (
        <div
          key={i}
          style={{ marginLeft: i === 0 ? 0 : `${spacing}px`, zIndex: visible.length - i }}
        >
          {React.isValidElement(child)
            ? React.cloneElement(child as React.ReactElement<AvatarProps>, { size })
            : child}
        </div>
      ))}

      {overflow > 0 && (
        <div
          style={{
            marginLeft:      `${spacing}px`,
            width:           sizePx,
            height:          sizePx,
            borderRadius:    'var(--radius-full)',
            backgroundColor: 'var(--color-bg-muted)',
            color:           'var(--color-text-secondary)',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            fontSize:        font,
            fontFamily:      'var(--font-sans)',
            fontWeight:      'var(--font-weight-semibold)',
            border:          '2px solid var(--color-surface-default)',
            userSelect:      'none',
            flexShrink:      0,
          }}
          aria-label={`${overflow} more`}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}

export default Avatar;
