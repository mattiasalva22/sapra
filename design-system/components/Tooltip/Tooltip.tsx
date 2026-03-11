import React from 'react';
import type { TooltipProps, TooltipPlacement } from './Tooltip.types';

// ---------------------------------------------------------------------------
// Position calculation
// ---------------------------------------------------------------------------

function getTooltipStyle(placement: TooltipPlacement, visible: boolean): React.CSSProperties {
  const base: React.CSSProperties = {
    position:        'absolute',
    zIndex:          9999,
    pointerEvents:   'none',
    opacity:         visible ? 1 : 0,
    transition:      [
      'opacity var(--duration-normal) var(--ease-in-out)',
      'transform var(--duration-normal) var(--ease-in-out)',
    ].join(', '),
  };

  const hiddenOffset = '4px';
  const visibleOffset = '0px';

  switch (placement) {
    case 'top':
    case 'top-start':
    case 'top-end':
      return {
        ...base,
        bottom:    'calc(100% + var(--space-1-5))',
        transform: visible ? `translateY(${visibleOffset})` : `translateY(${hiddenOffset})`,
        ...(placement === 'top'       ? { left: '50%', marginLeft: undefined, transform: visible ? 'translateX(-50%)' : 'translateX(-50%) translateY(4px)' } : {}),
        ...(placement === 'top-start' ? { left: 0 } : {}),
        ...(placement === 'top-end'   ? { right: 0 } : {}),
      };
    case 'bottom':
    case 'bottom-start':
    case 'bottom-end':
      return {
        ...base,
        top:       'calc(100% + var(--space-1-5))',
        transform: visible ? `translateY(${visibleOffset})` : `translateY(-${hiddenOffset})`,
        ...(placement === 'bottom'       ? { left: '50%', transform: visible ? 'translateX(-50%)' : 'translateX(-50%) translateY(-4px)' } : {}),
        ...(placement === 'bottom-start' ? { left: 0 } : {}),
        ...(placement === 'bottom-end'   ? { right: 0 } : {}),
      };
    case 'left':
      return {
        ...base,
        right:     'calc(100% + var(--space-1-5))',
        top:       '50%',
        transform: visible ? 'translateY(-50%)' : 'translateY(-50%) translateX(4px)',
      };
    case 'right':
      return {
        ...base,
        left:      'calc(100% + var(--space-1-5))',
        top:       '50%',
        transform: visible ? 'translateY(-50%)' : 'translateY(-50%) translateX(-4px)',
      };
    default:
      return base;
  }
}

// ---------------------------------------------------------------------------
// Tooltip component
// ---------------------------------------------------------------------------

let tooltipIdCounter = 0;

export function Tooltip({
  children,
  content,
  placement  = 'top',
  delayShow  = 300,
  delayHide  = 100,
  disabled   = false,
  maxWidth   = 240,
}: TooltipProps): React.ReactElement {
  const [visible, setVisible] = React.useState(false);
  const showTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = React.useRef(`sapra-tooltip-${++tooltipIdCounter}`);

  const show = () => {
    if (disabled) return;
    if (hideTimer.current) clearTimeout(hideTimer.current);
    showTimer.current = setTimeout(() => setVisible(true), delayShow);
  };

  const hide = () => {
    if (showTimer.current) clearTimeout(showTimer.current);
    hideTimer.current = setTimeout(() => setVisible(false), delayHide);
  };

  React.useEffect(() => {
    return () => {
      if (showTimer.current) clearTimeout(showTimer.current);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const tooltipStyle: React.CSSProperties = {
    backgroundColor: 'var(--color-text-primary)',
    color:           'var(--color-text-inverse)',
    borderRadius:    'var(--radius-sm)',
    padding:         'var(--space-1) var(--space-2)',
    fontSize:        'var(--font-size-xs)',
    fontFamily:      'var(--font-sans)',
    fontWeight:      'var(--font-weight-medium)',
    lineHeight:      'var(--line-height-normal)',
    boxShadow:       'var(--shadow-sm)',
    whiteSpace:      'nowrap',
    maxWidth:        typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
    overflowWrap:    'break-word',
    wordBreak:       'break-word',
    ...(typeof maxWidth !== 'undefined' && { whiteSpace: 'normal' }),
    ...getTooltipStyle(placement, visible),
  };

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {React.cloneElement(children, {
        'aria-describedby': disabled ? undefined : tooltipId.current,
      })}

      {!disabled && (
        <span
          role="tooltip"
          id={tooltipId.current}
          aria-hidden={!visible}
          style={tooltipStyle}
        >
          {content}
        </span>
      )}
    </span>
  );
}

export default Tooltip;
