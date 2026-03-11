import React from 'react';

export type SidebarVariant = 'default' | 'floating' | 'compact';

export interface SidebarNavItem {
  key:         string;
  label:       string;
  icon?:       React.ReactNode;
  badge?:      React.ReactNode;
  href?:       string;
  disabled?:   boolean;
  /** Children for nested nav */
  children?:   SidebarNavItem[];
}

export interface SidebarSection {
  key:    string;
  title?: string;
  items:  SidebarNavItem[];
}

export interface SidebarProps {
  /** Navigation sections */
  sections:      SidebarSection[];
  /** Currently active item key */
  activeKey?:    string;
  /** Called when nav item is clicked */
  onNavigate?:   (key: string, href?: string) => void;
  /** Whether sidebar is collapsed (icon-only mode) */
  collapsed?:    boolean;
  /** Width when expanded */
  width?:        number;
  /** Width when collapsed */
  collapsedWidth?: number;
  /** Visual variant */
  variant?:      SidebarVariant;
  /** Header slot (logo, brand name) */
  header?:       React.ReactNode;
  /** Footer slot (user profile, settings) */
  footer?:       React.ReactNode;
  /** Additional styles */
  style?:        React.CSSProperties;
  /** Additional class name */
  className?:    string;
}
