import React from 'react';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked (uncontrolled) */
  defaultChecked?: boolean;
  /** Indeterminate state (visually shows a dash) */
  indeterminate?: boolean;
  /** Change handler */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Disabled */
  disabled?: boolean;
  /** Size */
  size?: CheckboxSize;
  /** Label text */
  label?: string;
  /** Helper / description text */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Value attribute */
  value?: string;
  /** Name attribute */
  name?: string;
  /** Input ID */
  id?: string;
  /** aria-label */
  'aria-label'?: string;
  /** Additional styles */
  style?: React.CSSProperties;
}
