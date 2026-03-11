import React from 'react';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Called when modal should close (Escape, overlay click) */
  onClose: () => void;
  /** Modal content */
  children: React.ReactNode;
  /** Size of the modal dialog */
  size?: ModalSize;
  /** Prevent closing when overlay is clicked */
  closeOnOverlayClick?: boolean;
  /** Prevent closing when Escape is pressed */
  closeOnEsc?: boolean;
  /** aria-label for the dialog */
  'aria-label'?: string;
  /** aria-labelledby pointing to the title element */
  'aria-labelledby'?: string;
  /** aria-describedby pointing to the description element */
  'aria-describedby'?: string;
}

export interface ModalHeaderProps {
  children:   React.ReactNode;
  /** Show a close button */
  showClose?: boolean;
  onClose?:   () => void;
  style?:     React.CSSProperties;
}

export interface ModalBodyProps {
  children: React.ReactNode;
  style?:   React.CSSProperties;
}

export interface ModalFooterProps {
  children: React.ReactNode;
  style?:   React.CSSProperties;
  align?:   'left' | 'right' | 'center' | 'space-between';
}
