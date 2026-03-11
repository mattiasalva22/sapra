import React from 'react';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'
  | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

export interface TooltipProps {
  /** The element that triggers the tooltip */
  children: React.ReactElement;
  /** Tooltip content */
  content: React.ReactNode;
  /** Placement relative to the trigger */
  placement?: TooltipPlacement;
  /** Delay before showing (ms) */
  delayShow?: number;
  /** Delay before hiding (ms) */
  delayHide?: number;
  /** Disable the tooltip */
  disabled?: boolean;
  /** Max width of the tooltip */
  maxWidth?: string | number;
}
