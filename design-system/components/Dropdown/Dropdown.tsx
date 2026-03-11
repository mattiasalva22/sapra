import React from 'react';
import type { DropdownProps, DropdownPlacement } from './Dropdown.types';

// ---------------------------------------------------------------------------
// Placement styles
// ---------------------------------------------------------------------------

function getMenuPosition(placement: DropdownPlacement): React.CSSProperties {
  switch (placement) {
    case 'bottom-start': return { top: 'calc(100% + var(--space-1))', left: 0 };
    case 'bottom-end':   return { top: 'calc(100% + var(--space-1))', right: 0 };
    case 'bottom':       return { top: 'calc(100% + var(--space-1))', left: '50%', transform: 'translateX(-50%)' };
    case 'top-start':    return { bottom: 'calc(100% + var(--space-1))', left: 0 };
    case 'top-end':      return { bottom: 'calc(100% + var(--space-1))', right: 0 };
    case 'top':          return { bottom: 'calc(100% + var(--space-1))', left: '50%', transform: 'translateX(-50%)' };
  }
}

// ---------------------------------------------------------------------------
// Dropdown component
// ---------------------------------------------------------------------------

export function Dropdown({
  trigger,
  items,
  onSelect,
  placement  = 'bottom-start',
  minWidth   = 180,
  disabled   = false,
}: DropdownProps): React.ReactElement {
  const [isOpen,     setIsOpen]     = React.useState(false);
  const [activeIdx,  setActiveIdx]  = React.useState<number>(-1);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const menuRef      = React.useRef<HTMLDivElement>(null);

  const enabledItems = items.filter((item) => !item.separator && !item.disabled);

  const close = React.useCallback(() => {
    setIsOpen(false);
    setActiveIdx(-1);
  }, []);

  const open = () => {
    if (disabled) return;
    setIsOpen(true);
    setActiveIdx(0);
  };

  const toggle = () => (isOpen ? close() : open());

  // Close on outside click
  React.useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, close]);

  // Keyboard nav
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        open();
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        close();
        break;
      case 'ArrowDown':
        e.preventDefault();
        setActiveIdx((prev) => Math.min(prev + 1, enabledItems.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIdx((prev) => Math.max(prev - 1, 0));
        break;
      case 'Home':
        e.preventDefault();
        setActiveIdx(0);
        break;
      case 'End':
        e.preventDefault();
        setActiveIdx(enabledItems.length - 1);
        break;
      case 'Enter':
      case ' ': {
        e.preventDefault();
        const item = enabledItems[activeIdx];
        if (item) {
          onSelect?.(item.key);
          close();
        }
        break;
      }
      case 'Tab':
        close();
        break;
    }
  };

  const handleItemClick = (key: string) => {
    onSelect?.(key);
    close();
  };

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', display: 'inline-flex' }}
      onKeyDown={handleKeyDown}
    >
      {React.cloneElement(trigger, {
        onClick:       toggle,
        'aria-haspopup': 'menu',
        'aria-expanded': isOpen,
        disabled:      disabled || trigger.props.disabled,
      })}

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-orientation="vertical"
          style={{
            position:        'absolute',
            zIndex:          500,
            minWidth:        typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
            backgroundColor: 'var(--color-surface-overlay)',
            border:          '1px solid var(--color-border-default)',
            borderRadius:    'var(--radius-lg)',
            boxShadow:       'var(--shadow-lg)',
            padding:         'var(--space-1)',
            animation:       'sapra-slide-up-in var(--duration-moderate) var(--ease-enter)',
            ...getMenuPosition(placement),
          }}
        >
          {items.map((item, idx) => {
            if (item.separator) {
              return (
                <div
                  key={item.key}
                  role="separator"
                  aria-orientation="horizontal"
                  style={{
                    height:     '1px',
                    margin:     'var(--space-1) 0',
                    backgroundColor: 'var(--color-border-subtle)',
                  }}
                />
              );
            }

            const enabledIdx = enabledItems.indexOf(item);
            const isActive   = enabledIdx === activeIdx;

            return (
              <div
                key={item.key}
                role="menuitem"
                tabIndex={-1}
                aria-disabled={item.disabled}
                onClick={() => !item.disabled && handleItemClick(item.key)}
                onMouseEnter={() => !item.disabled && setActiveIdx(enabledIdx)}
                style={{
                  display:         'flex',
                  alignItems:      'center',
                  gap:             'var(--space-2)',
                  padding:         'var(--space-1-5) var(--space-2-5)',
                  borderRadius:    'var(--radius-md)',
                  fontSize:        'var(--font-size-sm)',
                  fontFamily:      'var(--font-sans)',
                  fontWeight:      'var(--font-weight-regular)',
                  color:           item.destructive
                    ? 'var(--color-error)'
                    : item.disabled
                    ? 'var(--color-text-disabled)'
                    : 'var(--color-text-primary)',
                  backgroundColor: isActive && !item.disabled
                    ? item.destructive
                      ? 'var(--color-error-subtle)'
                      : 'var(--color-bg-subtle)'
                    : 'transparent',
                  cursor:          item.disabled ? 'not-allowed' : 'pointer',
                  userSelect:      'none',
                  transition:      'background-color var(--duration-fast) var(--ease-in-out), color var(--duration-fast) var(--ease-in-out)',
                }}
              >
                {item.icon && (
                  <span
                    aria-hidden="true"
                    style={{
                      display:    'flex',
                      alignItems: 'center',
                      flexShrink: 0,
                      color:      item.destructive ? 'var(--color-error)' : 'var(--color-icon-default)',
                    }}
                  >
                    {item.icon}
                  </span>
                )}
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.suffix && (
                  <span
                    style={{
                      fontSize:   'var(--font-size-xs)',
                      color:      'var(--color-text-tertiary)',
                      flexShrink: 0,
                    }}
                  >
                    {item.suffix}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
