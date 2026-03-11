import React from 'react';

export type InputSize    = 'sm' | 'md' | 'lg';
export type InputVariant = 'default' | 'filled';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Size of the input field */
  size?: InputSize;
  /** Visual variant */
  variant?: InputVariant;
  /** Label displayed above the input */
  label?: string;
  /** Helper text shown below the input */
  helperText?: string;
  /** Error message — also triggers error state */
  error?: string;
  /** Success state */
  isSuccess?: boolean;
  /** Loading state — shows a spinner in the right slot */
  isLoading?: boolean;
  /** Icon or element rendered on the left inside the input */
  leftAdornment?: React.ReactNode;
  /** Icon or element rendered on the right inside the input */
  rightAdornment?: React.ReactNode;
  /** Stretch to full width of container */
  fullWidth?: boolean;
  /** ID used to connect label and input for accessibility */
  id?: string;
}
