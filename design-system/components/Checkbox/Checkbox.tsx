import React from 'react';
import type { CheckboxProps, CheckboxSize } from './Checkbox.types';

// ---------------------------------------------------------------------------
// Size map
// ---------------------------------------------------------------------------

const sizeMap: Record<CheckboxSize, { box: number; icon: number; font: string }> = {
  sm: { box: 14, icon: 10, font: 'var(--font-size-sm)' },
  md: { box: 18, icon: 12, font: 'var(--font-size-sm)' },
  lg: { box: 22, icon: 14, font: 'var(--font-size-md)' },
};

let checkboxIdCounter = 0;

// ---------------------------------------------------------------------------
// Checkbox component
// ---------------------------------------------------------------------------

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked,
      defaultChecked  = false,
      indeterminate   = false,
      onChange,
      disabled        = false,
      size            = 'md',
      label,
      helperText,
      error,
      value,
      name,
      id: externalId,
      'aria-label':    ariaLabel,
      style,
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked    = isControlled ? checked : internalChecked;

    const [isFocused, setIsFocused] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);

    const generatedId = React.useRef(`sapra-checkbox-${++checkboxIdCounter}`);
    const id          = externalId ?? generatedId.current;
    const helperId    = `${id}-helper`;

    const hasError = Boolean(error);
    const { box, icon, font } = sizeMap[size];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      const next = e.target.checked;
      if (!isControlled) setInternalChecked(next);
      onChange?.(next, e);
    };

    // Sync indeterminate DOM property
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate && !isChecked;
      }
    }, [indeterminate, isChecked]);

    const boxStyle: React.CSSProperties = {
      position:        'relative',
      display:         'inline-flex',
      alignItems:      'center',
      justifyContent:  'center',
      flexShrink:      0,
      width:           `${box}px`,
      height:          `${box}px`,
      borderRadius:    'var(--radius-sm)',
      border:          `2px solid ${
        hasError     ? 'var(--color-border-error)'
        : isChecked || indeterminate ? 'var(--color-brand-primary)'
        : isFocused  ? 'var(--color-border-focus)'
        : isHovered  ? 'var(--color-border-strong)'
        : 'var(--color-border-default)'
      }`,
      backgroundColor: (isChecked || indeterminate) && !disabled
        ? 'var(--color-brand-primary)'
        : 'var(--color-surface-default)',
      boxShadow:       isFocused ? 'var(--shadow-brand-sm)' : 'none',
      transition:      [
        'border-color var(--duration-normal) var(--ease-in-out)',
        'background-color var(--duration-normal) var(--ease-in-out)',
        'box-shadow var(--duration-normal) var(--ease-in-out)',
      ].join(', '),
    };

    return (
      <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 'var(--space-1)', ...style }}>
        <label
          htmlFor={id}
          style={{
            display:    'inline-flex',
            alignItems: 'flex-start',
            gap:        'var(--space-2)',
            cursor:     disabled ? 'not-allowed' : 'pointer',
            opacity:    disabled ? 0.5 : 1,
            userSelect: 'none',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div style={{ marginTop: '1px' }}>
            <input
              ref={(node) => {
                inputRef.current = node;
                if (typeof ref === 'function') ref(node);
                else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
              }}
              type="checkbox"
              id={id}
              checked={isChecked}
              disabled={disabled}
              value={value}
              name={name}
              onChange={handleChange}
              aria-label={ariaLabel}
              aria-invalid={hasError ? 'true' : undefined}
              aria-describedby={helperText || error ? helperId : undefined}
              onFocus={() => setIsFocused(true)}
              onBlur={() =>  setIsFocused(false)}
              style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
            />

            <div style={boxStyle} aria-hidden="true">
              {(isChecked && !indeterminate) && (
                <svg width={icon} height={icon} viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="2,6 5,9 10,3" />
                </svg>
              )}
              {indeterminate && (
                <svg width={icon} height={icon} viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="2" y1="6" x2="10" y2="6" />
                </svg>
              )}
            </div>
          </div>

          {label && (
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize:   font,
                fontWeight: 'var(--font-weight-regular)',
                color:      hasError ? 'var(--color-error)' : 'var(--color-text-primary)',
                lineHeight: 'var(--line-height-normal)',
              }}
            >
              {label}
            </span>
          )}
        </label>

        {(helperText || error) && (
          <span
            id={helperId}
            role={hasError ? 'alert' : undefined}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize:   'var(--font-size-xs)',
              color:      hasError ? 'var(--color-error)' : 'var(--color-text-tertiary)',
              lineHeight: 'var(--line-height-normal)',
              paddingLeft: `${box + 8}px`,
            }}
          >
            {error ?? helperText}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
export default Checkbox;
