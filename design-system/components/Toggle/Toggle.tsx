import React from 'react';
import type { ToggleProps, ToggleSize } from './Toggle.types';

// ---------------------------------------------------------------------------
// Size definitions
// ---------------------------------------------------------------------------

const sizeMap: Record<ToggleSize, { trackW: number; trackH: number; thumb: number; offset: number }> = {
  sm: { trackW: 32, trackH: 18, thumb: 12, offset: 3 },
  md: { trackW: 44, trackH: 24, thumb: 18, offset: 3 },
  lg: { trackW: 52, trackH: 28, thumb: 22, offset: 3 },
};

let toggleIdCounter = 0;

// ---------------------------------------------------------------------------
// Toggle component
// ---------------------------------------------------------------------------

export function Toggle({
  checked,
  defaultChecked = false,
  onChange,
  disabled       = false,
  size           = 'md',
  label,
  labelPosition  = 'right',
  helperText,
  'aria-label':   ariaLabel,
  id: externalId,
  style,
}: ToggleProps): React.ReactElement {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked    = isControlled ? checked : internalChecked;

  const generatedId = React.useRef(`sapra-toggle-${++toggleIdCounter}`);
  const id          = externalId ?? generatedId.current;

  const [isFocused, setIsFocused] = React.useState(false);

  const { trackW, trackH, thumb, offset } = sizeMap[size];
  const thumbTranslate = isChecked ? trackW - thumb - offset : offset;

  const handleChange = () => {
    if (disabled) return;
    const next = !isChecked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  const wrapperStyle: React.CSSProperties = {
    display:       'inline-flex',
    flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
    alignItems:    'flex-start',
    gap:           'var(--space-2)',
    cursor:        disabled ? 'not-allowed' : 'pointer',
    opacity:       disabled ? 0.5 : 1,
    userSelect:    'none',
    ...style,
  };

  const trackStyle: React.CSSProperties = {
    position:        'relative',
    display:         'inline-flex',
    flexShrink:      0,
    width:           `${trackW}px`,
    height:          `${trackH}px`,
    borderRadius:    'var(--radius-full)',
    backgroundColor: isChecked ? 'var(--color-brand-primary)' : 'var(--color-border-strong)',
    transition:      'background-color var(--duration-normal) var(--ease-in-out)',
    boxShadow:       isFocused ? 'var(--shadow-brand-sm)' : 'none',
    border:          '1px solid transparent',
    outline:         'none',
  };

  const thumbStyle: React.CSSProperties = {
    position:        'absolute',
    top:             `${offset}px`,
    left:            `${thumbTranslate}px`,
    width:           `${thumb}px`,
    height:          `${thumb}px`,
    borderRadius:    'var(--radius-full)',
    backgroundColor: '#ffffff',
    boxShadow:       'var(--shadow-sm)',
    transition:      'left var(--duration-normal) var(--ease-spring)',
  };

  return (
    <div>
      <label htmlFor={id} style={wrapperStyle}>
        {/* Hidden checkbox for accessibility */}
        <input
          type="checkbox"
          id={id}
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          aria-label={ariaLabel}
          style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
          onFocus={() => setIsFocused(true)}
          onBlur={()  => setIsFocused(false)}
        />

        {/* Visual track — acts as the accessible label target */}
        <div
          role="switch"
          aria-checked={isChecked}
          aria-disabled={disabled}
          style={trackStyle}
          tabIndex={-1}
        >
          <span style={thumbStyle} aria-hidden="true" />
        </div>

        {label && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-0-5)' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize:   'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)',
                color:      'var(--color-text-primary)',
                lineHeight: 'var(--line-height-normal)',
              }}
            >
              {label}
            </span>
            {helperText && (
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize:   'var(--font-size-xs)',
                  color:      'var(--color-text-tertiary)',
                  lineHeight: 'var(--line-height-normal)',
                }}
              >
                {helperText}
              </span>
            )}
          </div>
        )}
      </label>
    </div>
  );
}

export default Toggle;
