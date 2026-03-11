import React from 'react';
import type { SidebarProps, SidebarNavItem, SidebarVariant } from './Sidebar.types';

// ---------------------------------------------------------------------------
// Nav item component
// ---------------------------------------------------------------------------

interface NavItemProps {
  item:          SidebarNavItem;
  isActive:      boolean;
  collapsed:     boolean;
  onNavigate:    (key: string, href?: string) => void;
  depth?:        number;
}

function NavItem({ item, isActive, collapsed, onNavigate, depth = 0 }: NavItemProps): React.ReactElement {
  const [expanded, setExpanded] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (item.disabled) return;
    if (hasChildren) {
      setExpanded((prev) => !prev);
    } else {
      onNavigate(item.key, item.href);
    }
  };

  const itemStyle: React.CSSProperties = {
    display:         'flex',
    alignItems:      'center',
    gap:             collapsed ? 0 : 'var(--space-2)',
    padding:         collapsed
      ? 'var(--space-2)'
      : `var(--space-2) var(--space-3)`,
    marginLeft:      depth > 0 ? `calc(${depth} * var(--space-4))` : 0,
    borderRadius:    'var(--radius-md)',
    cursor:          item.disabled ? 'not-allowed' : 'pointer',
    userSelect:      'none',
    color:           isActive
      ? 'var(--color-brand-primary)'
      : item.disabled
      ? 'var(--color-text-disabled)'
      : isHovered
      ? 'var(--color-text-primary)'
      : 'var(--color-text-secondary)',
    backgroundColor: isActive
      ? 'var(--color-brand-primary-subtle)'
      : isHovered && !item.disabled
      ? 'var(--color-bg-subtle)'
      : 'transparent',
    fontFamily:      'var(--font-sans)',
    fontSize:        'var(--font-size-sm)',
    fontWeight:      isActive ? 'var(--font-weight-semibold)' : 'var(--font-weight-medium)',
    lineHeight:      'var(--line-height-normal)',
    transition:      [
      'color var(--duration-normal) var(--ease-in-out)',
      'background-color var(--duration-normal) var(--ease-in-out)',
    ].join(', '),
    justifyContent:  collapsed ? 'center' : 'flex-start',
    minHeight:       '36px',
    overflow:        'hidden',
    whiteSpace:      'nowrap',
    textOverflow:    'ellipsis',
    position:        'relative',
  };

  const iconStyle: React.CSSProperties = {
    display:    'flex',
    alignItems: 'center',
    flexShrink: 0,
    width:      '18px',
    height:     '18px',
    color:      isActive ? 'var(--color-brand-primary)' : 'inherit',
  };

  const ChevronIcon = () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      style={{
        flexShrink: 0,
        marginLeft: 'auto',
        transform:  expanded ? 'rotate(90deg)' : 'rotate(0deg)',
        transition: 'transform var(--duration-normal) var(--ease-in-out)',
      }}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );

  return (
    <>
      <div
        role="button"
        tabIndex={item.disabled ? -1 : 0}
        aria-current={isActive ? 'page' : undefined}
        aria-disabled={item.disabled}
        aria-expanded={hasChildren ? expanded : undefined}
        title={collapsed ? item.label : undefined}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={itemStyle}
      >
        {item.icon && (
          <span aria-hidden="true" style={iconStyle}>
            {item.icon}
          </span>
        )}

        {!collapsed && (
          <>
            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {item.label}
            </span>
            {item.badge && (
              <span style={{ flexShrink: 0 }}>{item.badge}</span>
            )}
            {hasChildren && <ChevronIcon />}
          </>
        )}
      </div>

      {/* Children */}
      {hasChildren && !collapsed && expanded && (
        <div role="group" aria-label={`${item.label} submenu`}>
          {item.children!.map((child) => (
            <NavItem
              key={child.key}
              item={child}
              isActive={false}
              collapsed={collapsed}
              onNavigate={onNavigate}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Sidebar component
// ---------------------------------------------------------------------------

export function Sidebar({
  sections,
  activeKey,
  onNavigate,
  collapsed        = false,
  width            = 260,
  collapsedWidth   = 64,
  variant          = 'default',
  header,
  footer,
  style,
  className,
}: SidebarProps): React.ReactElement {
  const currentWidth = collapsed ? collapsedWidth : width;

  const sidebarStyle: React.CSSProperties = {
    display:        'flex',
    flexDirection:  'column',
    width:          `${currentWidth}px`,
    minWidth:       `${currentWidth}px`,
    maxWidth:       `${currentWidth}px`,
    height:         '100%',
    overflowY:      'auto',
    overflowX:      'hidden',
    transition:     'width var(--duration-slow) var(--ease-spring-gentle), min-width var(--duration-slow) var(--ease-spring-gentle), max-width var(--duration-slow) var(--ease-spring-gentle)',
    backgroundColor: variant === 'default'
      ? 'var(--color-surface-default)'
      : variant === 'floating'
      ? 'var(--color-surface-raised)'
      : 'var(--color-bg-subtle)',
    borderRight:    variant !== 'floating' ? '1px solid var(--color-border-subtle)' : 'none',
    boxShadow:      variant === 'floating' ? 'var(--shadow-lg)' : 'none',
    borderRadius:   variant === 'floating' ? 'var(--radius-xl)' : 0,
    scrollbarWidth: 'thin',
    scrollbarColor: 'var(--color-border-default) transparent',
    flexShrink:     0,
    ...style,
  };

  const handleNavigate = (key: string, href?: string) => {
    onNavigate?.(key, href);
  };

  return (
    <nav aria-label="Sidebar navigation" style={sidebarStyle} className={className}>
      {/* Header */}
      {header && (
        <div
          style={{
            padding:      collapsed ? 'var(--space-4) var(--space-2)' : 'var(--space-4) var(--space-4)',
            borderBottom: '1px solid var(--color-border-subtle)',
            flexShrink:   0,
            overflow:     'hidden',
          }}
        >
          {header}
        </div>
      )}

      {/* Navigation sections */}
      <div style={{ flex: '1 1 auto', overflowY: 'auto', padding: 'var(--space-2)' }}>
        {sections.map((section, sIdx) => (
          <div key={section.key} style={{ marginBottom: sIdx < sections.length - 1 ? 'var(--space-4)' : 0 }}>
            {/* Section title */}
            {section.title && !collapsed && (
              <div
                style={{
                  fontFamily:    'var(--font-sans)',
                  fontSize:      'var(--font-size-2xs)',
                  fontWeight:    'var(--font-weight-semibold)',
                  color:         'var(--color-text-tertiary)',
                  letterSpacing: 'var(--letter-spacing-wider)',
                  textTransform: 'uppercase',
                  padding:       'var(--space-1) var(--space-3)',
                  marginBottom:  'var(--space-1)',
                }}
                aria-hidden="true"
              >
                {section.title}
              </div>
            )}

            {/* Items */}
            <div role="list" aria-label={section.title ?? `Section ${sIdx + 1}`}>
              {section.items.map((item) => (
                <div key={item.key} role="listitem">
                  <NavItem
                    item={item}
                    isActive={item.key === activeKey}
                    collapsed={collapsed}
                    onNavigate={handleNavigate}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      {footer && (
        <div
          style={{
            padding:   collapsed ? 'var(--space-4) var(--space-2)' : 'var(--space-4)',
            borderTop: '1px solid var(--color-border-subtle)',
            flexShrink: 0,
            overflow:  'hidden',
          }}
        >
          {footer}
        </div>
      )}
    </nav>
  );
}

export default Sidebar;
