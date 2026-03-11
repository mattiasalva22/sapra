import React from 'react';
import type { CardProps, CardHeaderProps, CardBodyProps, CardFooterProps, CardVariant, CardPadding } from './Card.types';

// ---------------------------------------------------------------------------
// Style maps
// ---------------------------------------------------------------------------

const variantMap: Record<CardVariant, React.CSSProperties> = {
  elevated: {
    backgroundColor: 'var(--color-surface-raised)',
    border:          '1px solid var(--color-border-subtle)',
    boxShadow:       'var(--shadow-md)',
  },
  outlined: {
    backgroundColor: 'var(--color-surface-default)',
    border:          '1px solid var(--color-border-default)',
    boxShadow:       'none',
  },
  filled: {
    backgroundColor: 'var(--color-bg-subtle)',
    border:          '1px solid var(--color-border-subtle)',
    boxShadow:       'none',
  },
  ghost: {
    backgroundColor: 'transparent',
    border:          'none',
    boxShadow:       'none',
  },
};

const paddingMap: Record<CardPadding, string> = {
  none: '0',
  sm:   'var(--space-3)',
  md:   'var(--space-4)',
  lg:   'var(--space-6)',
  xl:   'var(--space-8)',
};

// ---------------------------------------------------------------------------
// Card — compound component
// ---------------------------------------------------------------------------

function CardRoot({
  children,
  variant      = 'elevated',
  padding      = 'md',
  interactive  = false,
  fullWidth    = false,
  style,
  className,
  onClick,
  role,
  'aria-label': ariaLabel,
  tabIndex,
}: CardProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isActive,  setIsActive]  = React.useState(false);

  const interactiveStyle: React.CSSProperties = interactive
    ? {
        cursor:     'pointer',
        transition: [
          'box-shadow var(--duration-normal) var(--ease-in-out)',
          'border-color var(--duration-normal) var(--ease-in-out)',
          'transform var(--duration-fast) var(--ease-spring)',
        ].join(', '),
        ...(isHovered ? { boxShadow: 'var(--shadow-lg)', borderColor: 'var(--color-border-brand)' } : {}),
        ...(isActive  ? { transform: 'scale(0.99)' } : {}),
      }
    : {};

  const composedStyle: React.CSSProperties = {
    borderRadius:  'var(--radius-xl)',
    overflow:      'hidden',
    width:         fullWidth ? '100%' : 'auto',
    padding:       paddingMap[padding],
    ...variantMap[variant],
    ...interactiveStyle,
    ...style,
  };

  return (
    <div
      style={composedStyle}
      className={className}
      onClick={onClick}
      role={role ?? (interactive ? 'button' : undefined)}
      aria-label={ariaLabel}
      tabIndex={interactive ? (tabIndex ?? 0) : tabIndex}
      onMouseEnter={() => interactive && setIsHovered(true)}
      onMouseLeave={() => { interactive && setIsHovered(false); setIsActive(false); }}
      onMouseDown={() => interactive && setIsActive(true)}
      onMouseUp={() => interactive && setIsActive(false)}
      onKeyDown={(e) => {
        if (interactive && onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick(e as unknown as React.MouseEvent<HTMLDivElement>);
        }
      }}
    >
      {children}
    </div>
  );
}

function CardHeader({ children, style, className }: CardHeaderProps) {
  return (
    <div
      style={{
        padding:       'var(--space-4) var(--space-4) 0',
        fontWeight:    'var(--font-weight-semibold)',
        fontFamily:    'var(--font-sans)',
        color:         'var(--color-text-primary)',
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

function CardBody({ children, style, className }: CardBodyProps) {
  return (
    <div
      style={{ padding: 'var(--space-4)', fontFamily: 'var(--font-sans)', color: 'var(--color-text-secondary)', ...style }}
      className={className}
    >
      {children}
    </div>
  );
}

function CardFooter({ children, style, className, align = 'right' }: CardFooterProps) {
  const justifyContent =
    align === 'left'          ? 'flex-start'
    : align === 'center'      ? 'center'
    : align === 'right'       ? 'flex-end'
    : 'space-between';

  return (
    <div
      style={{
        display:         'flex',
        alignItems:      'center',
        justifyContent,
        gap:             'var(--space-2)',
        padding:         '0 var(--space-4) var(--space-4)',
        borderTop:       '1px solid var(--color-border-subtle)',
        marginTop:       'auto',
        paddingTop:      'var(--space-4)',
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Compound export
// ---------------------------------------------------------------------------

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body:   CardBody,
  Footer: CardFooter,
});

export default Card;
