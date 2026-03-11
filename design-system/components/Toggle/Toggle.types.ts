import React from 'react';

export type ToggleSize = 'sm' | 'md' | 'lg';

export interface ToggleProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state (uncontrolled) */
  defaultChecked?: boolean;
  /** Change handler */
  onChange?: (checked: boolean) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Size */
  size?: ToggleSize;
  /** Label displayed next to the toggle */
  label?: string;
  /** Label position */
  labelPosition?: 'left' | 'right';
  /** Helper text below the toggle */
  helperText?: string;
  /** aria-label when no visible label */
  'aria-label'?: string;
  /** ID for the input */
  id?: string;
  /** Additional styles */
  style?: React.CSSProperties;
}
