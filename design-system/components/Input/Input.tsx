import React from 'react';
import type { InputProps, InputSize } from './Input.types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let idCounter = 0;
function useId(prefix = 'sapra-input'): string {
  const ref = React.useRef<string | null>(null);
  if (!ref.current) {
    ref.current = `${prefix}-${++idCounter}`;
  }
  return ref.current;
}

const sizeMap: Record<InputSize, { height: string; fontSize: string; padding: string; adornmentSize: number }> = {
  sm: { height: '32px', fontSize: 'var(--font-size-sm)', padding: 'var(--space-2) var(--space-3)',  adornmentSize: 14 },
  md: { height: '40px', fontSize: 'var(--font-size-sm)', padding: 'var(--space-2) var(--space-4)',  adornmentSize: 16 },
  lg: { height: '48px', fontSize: 'var(--font-size-md)', padding: 'var(--space-3) var(--space-4)',  adornmentSize: 18 },
};

// ---------------------------------------------------------------------------
// Spinner
// ---------------------------------------------------------------------------

function Spinner({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ animation: 'sapra-spin 0.75s linear infinite', flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="10" opacity="0.4" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Input component
// ---------------------------------------------------------------------------

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size         = 'md',
      variant      = 'default',
      label,
      helperText,
      error,
      isSuccess    = false,
      isLoading    = false,
      leftAdornment,
      rightAdornment,
      fullWidth    = false,
      id: externalId,
      disabled,
      style,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const id          = externalId ?? generatedId;
    const helperId    = `${id}-helper`;
    const hasError    = Boolean(error);

    const [isFocused, setIsFocused] = React.useState(false);

    const { height, fontSize, padding, adornmentSize } = sizeMap[size];

    const hasLeft  = Boolean(leftAdornment);
    const hasRight = Boolean(rightAdornment) || isLoading;

    const wrapperStyle: React.CSSProperties = {
      display:       'flex',
      flexDirection: 'column',
      gap:           'var(--space-1)',
      width:         fullWidth ? '100%' : 'auto',
    };

    const containerStyle: React.CSSProperties = {
      position:        'relative',
      display:         'flex',
      alignItems:      'center',
      height,
      borderRadius:    'var(--radius-md)',
      border:          `1px solid ${
        hasError     ? 'var(--color-border-error)'
        : isSuccess  ? 'var(--color-success)'
        : isFocused  ? 'var(--color-border-focus)'
        : 'var(--color-border-default)'
      }`,
      backgroundColor: variant === 'filled' ? 'var(--color-bg-subtle)' : 'var(--color-surface-default)',
      boxShadow:       isFocused
        ? hasError
          ? 'var(--shadow-error-sm)'
          : 'var(--shadow-brand-sm)'
        : 'none',
      transition: [
        'border-color var(--duration-normal) var(--ease-in-out)',
        'box-shadow var(--duration-normal) var(--ease-in-out)',
      ].join(', '),
      opacity: disabled ? 0.5 : 1,
      cursor:  disabled ? 'not-allowed' : 'text',
    };

    const inputStyle: React.CSSProperties = {
      flex:            '1 1 auto',
      height:          '100%',
      border:          'none',
      outline:         'none',
      background:      'transparent',
      fontSize,
      fontFamily:      'var(--font-sans)',
      color:           'var(--color-text-primary)',
      paddingLeft:     hasLeft  ? `calc(${adornmentSize}px + var(--space-6))` : (padding.split(' ')[1] ?? 'var(--space-4)'),
      paddingRight:    hasRight ? `calc(${adornmentSize}px + var(--space-6))` : (padding.split(' ')[1] ?? 'var(--space-4)'),
      cursor:          disabled ? 'not-allowed' : 'text',
      width:           '100%',
    };

    const adornmentStyle = (side: 'left' | 'right'): React.CSSProperties => ({
      position:        'absolute',
      [side]:          'var(--space-3)',
      top:             '50%',
      transform:       'translateY(-50%)',
      display:         'flex',
      alignItems:      'center',
      justifyContent:  'center',
      color:           hasError ? 'var(--color-error)' : 'var(--color-icon-subtle)',
      pointerEvents:   'none',
      flexShrink:      0,
    });

    const labelStyle: React.CSSProperties = {
      fontSize:   'var(--font-size-sm)',
      fontWeight: 'var(--font-weight-medium)',
      color:      hasError ? 'var(--color-error)' : 'var(--color-text-primary)',
      fontFamily: 'var(--font-sans)',
      lineHeight: 'var(--line-height-normal)',
    };

    const helperStyle: React.CSSProperties = {
      fontSize:   'var(--font-size-xs)',
      fontFamily: 'var(--font-sans)',
      lineHeight: 'var(--line-height-normal)',
      color:      hasError ? 'var(--color-error)' : 'var(--color-text-tertiary)',
    };

    return (
      <div style={{ ...wrapperStyle, ...style }}>
        {label && (
          <label htmlFor={id} style={labelStyle}>
            {label}
          </label>
        )}

        <div style={containerStyle}>
          {leftAdornment && (
            <span style={adornmentStyle('left')} aria-hidden="true">
              {leftAdornment}
            </span>
          )}

          <input
            ref={ref}
            id={id}
            disabled={disabled}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={helperText || error ? helperId : undefined}
            style={inputStyle}
            onFocus={(e) => { setIsFocused(true);  onFocus?.(e); }}
            onBlur={(e)  => { setIsFocused(false); onBlur?.(e); }}
            {...rest}
          />

          {(rightAdornment || isLoading) && (
            <span style={adornmentStyle('right')} aria-hidden={!isLoading}>
              {isLoading ? <Spinner size={adornmentSize} /> : rightAdornment}
            </span>
          )}
        </div>

        {(helperText || error) && (
          <span id={helperId} style={helperStyle} role={hasError ? 'alert' : undefined}>
            {error ?? helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
