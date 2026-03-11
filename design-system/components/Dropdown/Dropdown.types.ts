import React from 'react';

export type DropdownPlacement = 'bottom-start' | 'bottom-end' | 'bottom' | 'top-start' | 'top-end' | 'top';

export interface DropdownItem {
  /** Unique key */
  key:       string;
  /** Display label */
  label:     React.ReactNode;
  /** Left icon */
  icon?:     React.ReactNode;
  /** Right element (e.g., keyboard shortcut) */
  suffix?:   React.ReactNode;
  /** Disabled state */
  disabled?: boolean;
  /** Render as a separator instead of item */
  separator?: boolean;
  /** Destructive style */
  destructive?: boolean;
}

export interface DropdownProps {
  /** The trigger element */
  trigger:    React.ReactElement;
  /** Menu items */
  items:      DropdownItem[];
  /** Called when an item is selected */
  onSelect?:  (key: string) => void;
  /** Placement of the dropdown */
  placement?: DropdownPlacement;
  /** Min width of dropdown panel */
  minWidth?:  number | string;
  /** Disabled state */
  disabled?:  boolean;
}
