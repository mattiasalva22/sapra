import React from 'react';
import type { ButtonProps, ButtonVariant, ButtonSize } from './Button.types';

// ---------------------------------------------------------------------------
// Style maps (CSS custom properties — no hardcoded colors)
// ---------------------------------------------------------------------------

const baseStyles: React.CSSProperties = {
  display:        'inline-flex',
  alignItems:     'center',
  justifyContent: 'center',
  gap:            'var(--space-1-5)',
  fontFamily:     'var(--font-sans)',
  fontWeight:     'var(--font-weight-medium)',
  lineHeight:     'var(--line-height-none)',
  whiteSpace:     'nowrap',
  cursor:         'pointer',
  userSelect:     'none',
  border:         '1px solid transparent',
  transition:     [
    'color var(--duration-normal) var(--ease-in-out)',
    'background-color var(--duration-normal) var(--ease-in-out)',
    'border-color var(--duration-normal) var(--ease-in-out)',
    'box-shadow var(--duration-normal) var(--ease-in-out)',
    'opacity var(--duration-normal) var(--ease-in-out)',
    'transform var(--duration-fast) var(--ease-spring)',
  ].join(', '),
  textDecoration: 'none',
  position:       'relative',
  overflow:       'hidden',
};

const variantStyleMap: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: 'var(--color-brand-primary)',
    color:           'var(--color-text-on-brand)',
    borderColor:     'var(--color-brand-primary)',
    boxShadow:       'var(--shadow-xs)',
    borderRadius:    'var(--radius-md)',
  },
  secondary: {
    backgroundColor: 'var(--color-surface-default)',
    color:           'var(--color-text-primary)',
    borderColor:     'var(--color-border-default)',
    boxShadow:       'var(--shadow-xs)',
    borderRadius:    'var(--radius-md)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color:           'var(--color-text-secondary)',
    borderColor:     'transparent',
    borderRadius:    'var(--radius-md)',
  },
  outline: {
    backgroundColor: 'transparent',
    color:           'var(--color-brand-primary)',
    borderColor:     'var(--color-brand-primary)',
    borderRadius:    'var(--radius-md)',
  },
  destructive: {
    backgroundColor: 'var(--color-error)',
    color:           'var(--color-text-on-brand)',
    borderColor:     'var(--color-error)',
    boxShadow:       'var(--shadow-xs)',
    borderRadius:    'var(--radius-md)',
  },
  link: {
    backgroundColor: 'transparent',
    color:           'var(--color-text-link)',
    borderColor:     'transparent',
    textDecoration:  'underline',
    textUnderlineOffset: '2px',
    borderRadius:    'var(--radius-sm)',
    padding:         '0',
    height:          'auto',
  },
};

const sizeStyleMap: Record<ButtonSize, React.CSSProperties> = {
  xs: {
    height:     '28px',
    padding:    '0 var(--space-2)',
    fontSize:   'var(--font-size-xs)',
    gap:        'var(--space-1)',
    borderRadius: 'var(--radius-sm)',
  },
  sm: {
    height:     '32px',
    padding:    '0 var(--space-3)',
    fontSize:   'var(--font-size-sm)',
    gap:        'var(--space-1-5)',
  },
  md: {
    height:     '40px',
    padding:    '0 var(--space-4)',
    fontSize:   'var(--font-size-sm)',
    gap:        'var(--space-1-5)',
  },
  lg: {
    height:     '48px',
    padding:    '0 var(--space-6)',
    fontSize:   'var(--font-size-md)',
    gap:        'var(--space-2)',
  },
  xl: {
    height:     '56px',
    padding:    '0 var(--space-8)',
    fontSize:   'var(--font-size-lg)',
    gap:        'var(--space-2)',
  },
};

// ---------------------------------------------------------------------------
// Spinner sub-component
// ---------------------------------------------------------------------------

const spinnerSizeMap: Record<ButtonSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
};

function Spinner({ size }: { size: ButtonSize }) {
  const px = spinnerSizeMap[size];
  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{
        animation: 'sapra-spin 0.75s linear infinite',
        flexShrink: 0,
      }}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="32"
        strokeDashoffset="10"
        opacity="0.4"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Button component
// ---------------------------------------------------------------------------

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant    = 'primary',
      size       = 'md',
      isLoading  = false,
      leftIcon,
      rightIcon,
      fullWidth  = false,
      iconOnly   = false,
      children,
      disabled,
      style,
      onMouseEnter,
      onMouseLeave,
      onMouseDown,
      onMouseUp,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const [isHovered, setIsHovered]   = React.useState(false);
    const [isActive,  setIsActive]    = React.useState(false);
    const [isFocused, setIsFocused]   = React.useState(false);

    const isDisabled = disabled || isLoading;

    // Hover / active style overrides
    const hoverStyle = React.useMemo((): React.CSSProperties => {
      if (!isHovered || isDisabled) return {};
      switch (variant) {
        case 'primary':
          return { backgroundColor: 'var(--color-brand-primary-hover)', borderColor: 'var(--color-brand-primary-hover)' };
        case 'secondary':
          return { backgroundColor: 'var(--color-bg-subtle)', borderColor: 'var(--color-border-strong)' };
        case 'ghost':
          return { backgroundColor: 'var(--color-bg-subtle)', color: 'var(--color-text-primary)' };
        case 'outline':
          return { backgroundColor: 'var(--color-brand-primary-subtle)' };
        case 'destructive':
          return { backgroundColor: 'var(--color-red-700, #b91c1c)', borderColor: 'var(--color-red-700, #b91c1c)' };
        case 'link':
          return { color: 'var(--color-text-link-hover)' };
        default:
          return {};
      }
    }, [isHovered, isDisabled, variant]);

    const activeStyle = React.useMemo((): React.CSSProperties => {
      if (!isActive || isDisabled) return {};
      return { transform: 'scale(0.98)' };
    }, [isActive, isDisabled]);

    const focusStyle = React.useMemo((): React.CSSProperties => {
      if (!isFocused || isDisabled) return {};
      if (variant === 'destructive') return { boxShadow: 'var(--shadow-error-sm)' };
      return { boxShadow: 'var(--shadow-brand-sm)' };
    }, [isFocused, isDisabled, variant]);

    const iconOnlyStyle: React.CSSProperties = iconOnly
      ? { padding: 0, width: sizeStyleMap[size].height, gap: 0 }
      : {};

    const composedStyle: React.CSSProperties = {
      ...baseStyles,
      ...variantStyleMap[variant],
      ...sizeStyleMap[size],
      ...(fullWidth  ? { width: '100%' }       : {}),
      ...(isDisabled ? { opacity: 0.5, cursor: 'not-allowed', transform: 'none' } : {}),
      ...hoverStyle,
      ...activeStyle,
      ...focusStyle,
      ...iconOnlyStyle,
      ...style,
    };

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={isLoading}
        style={composedStyle}
        onMouseEnter={(e) => { setIsHovered(true);  onMouseEnter?.(e); }}
        onMouseLeave={(e) => { setIsHovered(false); setIsActive(false); onMouseLeave?.(e); }}
        onMouseDown={(e)  => { setIsActive(true);   onMouseDown?.(e); }}
        onMouseUp={(e)    => { setIsActive(false);  onMouseUp?.(e); }}
        onFocus={(e)      => { setIsFocused(true);  onFocus?.(e); }}
        onBlur={(e)       => { setIsFocused(false); onBlur?.(e); }}
        {...rest}
      >
        {isLoading ? (
          <Spinner size={size} />
        ) : leftIcon ? (
          <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {leftIcon}
          </span>
        ) : null}

        {!iconOnly && children && (
          <span>{children}</span>
        )}

        {iconOnly && !isLoading && (
          <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center' }}>
            {leftIcon ?? children}
          </span>
        )}

        {!isLoading && !iconOnly && rightIcon && (
          <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
