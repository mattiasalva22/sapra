import React from 'react';
import type { TabsProps, TabsVariant, TabsSize } from './Tabs.types';

// ---------------------------------------------------------------------------
// Size map
// ---------------------------------------------------------------------------

const sizeMap: Record<TabsSize, { fontSize: string; height: string; padding: string; gap: string }> = {
  sm: { fontSize: 'var(--font-size-xs)', height: '32px', padding: '0 var(--space-3)',   gap: 'var(--space-1)' },
  md: { fontSize: 'var(--font-size-sm)', height: '40px', padding: '0 var(--space-4)',   gap: 'var(--space-1-5)' },
  lg: { fontSize: 'var(--font-size-md)', height: '48px', padding: '0 var(--space-5)',   gap: 'var(--space-2)' },
};

// ---------------------------------------------------------------------------
// Variant style factories
// ---------------------------------------------------------------------------

function getTabListStyle(variant: TabsVariant): React.CSSProperties {
  switch (variant) {
    case 'line':
      return {
        display:        'flex',
        borderBottom:   '1px solid var(--color-border-default)',
        gap:            'var(--space-1)',
        overflowX:      'auto',
        scrollbarWidth: 'none',
      };
    case 'enclosed':
      return {
        display:        'flex',
        backgroundColor: 'var(--color-bg-subtle)',
        borderRadius:   'var(--radius-lg)',
        padding:        'var(--space-1)',
        gap:            'var(--space-1)',
        overflowX:      'auto',
        scrollbarWidth: 'none',
      };
    case 'pills':
      return {
        display:        'flex',
        gap:            'var(--space-1)',
        overflowX:      'auto',
        scrollbarWidth: 'none',
      };
  }
}

function getTabStyle(
  variant:    TabsVariant,
  size:       TabsSize,
  isActive:   boolean,
  isDisabled: boolean,
  isHovered:  boolean
): React.CSSProperties {
  const { fontSize, height, padding, gap } = sizeMap[size];

  const base: React.CSSProperties = {
    display:        'inline-flex',
    alignItems:     'center',
    justifyContent: 'center',
    gap,
    height,
    padding,
    fontSize,
    fontFamily:     'var(--font-sans)',
    fontWeight:     'var(--font-weight-medium)',
    lineHeight:     'var(--line-height-none)',
    whiteSpace:     'nowrap',
    cursor:         isDisabled ? 'not-allowed' : 'pointer',
    opacity:        isDisabled ? 0.4 : 1,
    border:         'none',
    background:     'transparent',
    transition:     [
      'color var(--duration-normal) var(--ease-in-out)',
      'background-color var(--duration-normal) var(--ease-in-out)',
      'box-shadow var(--duration-normal) var(--ease-in-out)',
    ].join(', '),
    flexShrink:     0,
    userSelect:     'none',
  };

  switch (variant) {
    case 'line':
      return {
        ...base,
        borderRadius:  'var(--radius-md) var(--radius-md) 0 0',
        color:         isActive  ? 'var(--color-brand-primary)' : isHovered ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        boxShadow:     isActive  ? 'inset 0 -2px 0 var(--color-brand-primary)' : 'none',
        marginBottom:  '-1px',
      };
    case 'enclosed':
      return {
        ...base,
        borderRadius:    'var(--radius-md)',
        color:           isActive  ? 'var(--color-text-primary)' : isHovered ? 'var(--color-text-secondary)' : 'var(--color-text-tertiary)',
        backgroundColor: isActive  ? 'var(--color-surface-default)' : isHovered ? 'var(--color-surface-default)' : 'transparent',
        boxShadow:       isActive  ? 'var(--shadow-xs)' : 'none',
      };
    case 'pills':
      return {
        ...base,
        borderRadius:    'var(--radius-full)',
        color:           isActive  ? 'var(--color-text-on-brand)' : isHovered ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        backgroundColor: isActive  ? 'var(--color-brand-primary)' : isHovered ? 'var(--color-bg-muted)' : 'transparent',
      };
  }
}

// ---------------------------------------------------------------------------
// Tabs component
// ---------------------------------------------------------------------------

export function Tabs({
  tabs,
  activeKey,
  defaultKey,
  onChange,
  variant   = 'line',
  size      = 'md',
  fullWidth = false,
  panels,
  style,
  className,
}: TabsProps): React.ReactElement {
  const firstKey = tabs[0]?.key ?? '';
  const [internalKey, setInternalKey] = React.useState(defaultKey ?? firstKey);
  const isControlled = activeKey !== undefined;
  const currentKey   = isControlled ? activeKey : internalKey;

  const [hoveredKey, setHoveredKey] = React.useState<string | null>(null);

  const tabListId = React.useId?.() ?? 'sapra-tabs';

  const handleSelect = (key: string) => {
    const tab = tabs.find((t) => t.key === key);
    if (!tab || tab.disabled) return;
    if (!isControlled) setInternalKey(key);
    onChange?.(key);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, currentIdx: number) => {
    const enabledTabs = tabs.filter((t) => !t.disabled);
    const currentEnabledIdx = enabledTabs.findIndex((t) => t.key === currentKey);
    let nextIdx: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (currentEnabledIdx + 1) % enabledTabs.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (currentEnabledIdx - 1 + enabledTabs.length) % enabledTabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = enabledTabs.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const nextKey = enabledTabs[nextIdx]?.key;
      if (nextKey) {
        handleSelect(nextKey);
        const btn = document.getElementById(`${tabListId}-tab-${nextKey}`);
        btn?.focus();
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }} className={className}>
      {/* Tab list */}
      <div
        role="tablist"
        aria-label="Tabs"
        style={{ ...getTabListStyle(variant), ...(fullWidth ? { width: '100%' } : {}) }}
      >
        {tabs.map((tab, idx) => {
          const isActive   = tab.key === currentKey;
          const isDisabled = Boolean(tab.disabled);
          const isHovered  = hoveredKey === tab.key;

          return (
            <button
              key={tab.key}
              id={`${tabListId}-tab-${tab.key}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tabListId}-panel-${tab.key}`}
              aria-disabled={isDisabled}
              disabled={isDisabled}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSelect(tab.key)}
              onMouseEnter={() => setHoveredKey(tab.key)}
              onMouseLeave={() => setHoveredKey(null)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{
                ...getTabStyle(variant, size, isActive, isDisabled, isHovered),
                ...(fullWidth ? { flex: 1 } : {}),
              }}
            >
              {tab.icon && (
                <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                  {tab.icon}
                </span>
              )}
              <span>{tab.label}</span>
              {tab.badge && (
                <span aria-label={`${String(tab.badge)} items`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Panels */}
      {panels && (
        <div style={{ marginTop: 'var(--space-4)' }}>
          {tabs.map((tab) => (
            <div
              key={tab.key}
              id={`${tabListId}-panel-${tab.key}`}
              role="tabpanel"
              aria-labelledby={`${tabListId}-tab-${tab.key}`}
              hidden={tab.key !== currentKey}
              tabIndex={0}
              style={{
                fontFamily: 'var(--font-sans)',
                color:      'var(--color-text-secondary)',
                outline:    'none',
              }}
            >
              {tab.key === currentKey ? panels[tab.key] : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tabs;
