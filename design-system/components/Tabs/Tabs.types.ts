import React from 'react';

export type TabsVariant = 'line' | 'enclosed' | 'pills';
export type TabsSize    = 'sm' | 'md' | 'lg';

export interface TabItem {
  /** Unique key */
  key:       string;
  /** Tab label */
  label:     React.ReactNode;
  /** Icon rendered before label */
  icon?:     React.ReactNode;
  /** Badge/counter rendered after label */
  badge?:    React.ReactNode;
  /** Disable this specific tab */
  disabled?: boolean;
}

export interface TabsProps {
  /** Array of tab definitions */
  tabs:          TabItem[];
  /** Controlled active tab key */
  activeKey?:    string;
  /** Default active tab (uncontrolled) */
  defaultKey?:   string;
  /** Called when active tab changes */
  onChange?:     (key: string) => void;
  /** Visual style variant */
  variant?:      TabsVariant;
  /** Size */
  size?:         TabsSize;
  /** Full width tabs */
  fullWidth?:    boolean;
  /** Content panels — keyed by tab key */
  panels?:       Record<string, React.ReactNode>;
  /** Additional styles on the tabs container */
  style?:        React.CSSProperties;
  /** Additional class name */
  className?:    string;
}
