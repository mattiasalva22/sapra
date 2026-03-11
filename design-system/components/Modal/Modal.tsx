import React from 'react';
import type { ModalProps, ModalHeaderProps, ModalBodyProps, ModalFooterProps, ModalSize } from './Modal.types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const sizeMap: Record<ModalSize, string> = {
  sm:   '400px',
  md:   '560px',
  lg:   '720px',
  xl:   '900px',
  full: '100%',
};

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function ModalHeader({ children, showClose = true, onClose, style }: ModalHeaderProps) {
  return (
    <div
      style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        padding:        'var(--space-5) var(--space-6)',
        borderBottom:   '1px solid var(--color-border-subtle)',
        fontFamily:     'var(--font-sans)',
        fontSize:       'var(--font-size-lg)',
        fontWeight:     'var(--font-weight-semibold)',
        color:          'var(--color-text-primary)',
        ...style,
      }}
    >
      <span>{children}</span>
      {showClose && onClose && (
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            width:           '32px',
            height:          '32px',
            borderRadius:    'var(--radius-md)',
            border:          'none',
            background:      'transparent',
            color:           'var(--color-icon-subtle)',
            cursor:          'pointer',
            transition:      'background-color var(--duration-normal) var(--ease-in-out), color var(--duration-normal) var(--ease-in-out)',
            flexShrink:      0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-bg-muted)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-primary)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-icon-subtle)';
          }}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
}

function ModalBody({ children, style }: ModalBodyProps) {
  return (
    <div
      style={{
        padding:    'var(--space-6)',
        fontFamily: 'var(--font-sans)',
        fontSize:   'var(--font-size-sm)',
        color:      'var(--color-text-secondary)',
        overflowY:  'auto',
        flex:       '1 1 auto',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ModalFooter({ children, style, align = 'right' }: ModalFooterProps) {
  const justifyContent =
    align === 'left'         ? 'flex-start'
    : align === 'center'     ? 'center'
    : align === 'right'      ? 'flex-end'
    : 'space-between';

  return (
    <div
      style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent,
        gap:            'var(--space-3)',
        padding:        'var(--space-4) var(--space-6)',
        borderTop:      '1px solid var(--color-border-subtle)',
        flexShrink:     0,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Modal root
// ---------------------------------------------------------------------------

function ModalRoot({
  isOpen,
  onClose,
  children,
  size                = 'md',
  closeOnOverlayClick = true,
  closeOnEsc          = true,
  'aria-label':        ariaLabel,
  'aria-labelledby':   ariaLabelledBy,
  'aria-describedby':  ariaDescribedBy,
}: ModalProps) {
  const [isMounted,  setIsMounted]  = React.useState(false);
  const [isVisible,  setIsVisible]  = React.useState(false);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  // Mount/unmount with animation
  React.useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
    } else {
      setIsVisible(false);
      const timer = setTimeout(() => setIsMounted(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Keyboard handling
  React.useEffect(() => {
    if (!isOpen || !closeOnEsc) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, closeOnEsc, onClose]);

  // Body scroll lock
  React.useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [isOpen]);

  // Focus trap
  React.useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    first?.focus();

    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last)  { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', trap);
    return () => document.removeEventListener('keydown', trap);
  }, [isOpen, isMounted]);

  if (!isMounted) return null;

  const width = size === 'full' ? `calc(100% - var(--space-8))` : sizeMap[size];
  const maxHeight = size === 'full' ? `calc(100vh - var(--space-8))` : '90vh';

  return (
    <div
      role="presentation"
      style={{
        position:       'fixed',
        inset:          0,
        zIndex:         1000,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        'var(--space-4)',
      }}
    >
      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={closeOnOverlayClick ? onClose : undefined}
        style={{
          position:        'absolute',
          inset:           0,
          backgroundColor: 'var(--color-bg-overlay)',
          opacity:         isVisible ? 1 : 0,
          transition:      'opacity var(--duration-moderate) var(--ease-in-out)',
          backdropFilter:  'blur(4px)',
        }}
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        style={{
          position:        'relative',
          display:         'flex',
          flexDirection:   'column',
          width,
          maxWidth:        '100%',
          maxHeight,
          backgroundColor: 'var(--color-surface-overlay)',
          borderRadius:    'var(--radius-xl)',
          boxShadow:       'var(--shadow-2xl)',
          border:          '1px solid var(--color-border-subtle)',
          opacity:         isVisible ? 1 : 0,
          transform:       isVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(8px)',
          transition:      [
            'opacity var(--duration-moderate) var(--ease-enter)',
            'transform var(--duration-moderate) var(--ease-enter)',
          ].join(', '),
          overflow:        'hidden',
        }}
      >
        {/* Inject onClose into ModalHeader children */}
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && (child.type as { displayName?: string })?.displayName === 'ModalHeader') {
            return React.cloneElement(child as React.ReactElement<ModalHeaderProps>, { onClose });
          }
          return child;
        })}
      </div>
    </div>
  );
}

ModalHeader.displayName  = 'ModalHeader';
ModalBody.displayName    = 'ModalBody';
ModalFooter.displayName  = 'ModalFooter';

export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body:   ModalBody,
  Footer: ModalFooter,
});

export default Modal;
