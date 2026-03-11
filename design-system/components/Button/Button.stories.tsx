import React from 'react';
import { Button } from './Button';
import type { ButtonProps } from './Button.types';

// ---------------------------------------------------------------------------
// Mock Storybook types (replace with actual @storybook/react when configured)
// ---------------------------------------------------------------------------

type Meta<T> = {
  title: string;
  component: React.ComponentType<T>;
  parameters?: Record<string, unknown>;
  argTypes?: Partial<Record<keyof T, unknown>>;
};

type StoryObj<T> = {
  args?: Partial<T>;
  render?: (args: T) => React.ReactNode;
  name?: string;
};

// ---------------------------------------------------------------------------
// Meta
// ---------------------------------------------------------------------------

const meta: Meta<ButtonProps> = {
  title:     'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant:   { control: 'select', options: ['primary', 'secondary', 'ghost', 'outline', 'destructive', 'link'] },
    size:      { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    isLoading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    disabled:  { control: 'boolean' },
    iconOnly:  { control: 'boolean' },
  },
};

export default meta;

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: StoryObj<ButtonProps> = {
  args: {
    variant:  'primary',
    size:     'md',
    children: 'Button',
  },
};

export const AllVariants: StoryObj<ButtonProps> = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const AllSizes: StoryObj<ButtonProps> = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  ),
};

export const Loading: StoryObj<ButtonProps> = {
  args: {
    variant:   'primary',
    isLoading: true,
    children:  'Loading…',
  },
};

export const Disabled: StoryObj<ButtonProps> = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button variant="primary"     disabled>Primary</Button>
      <Button variant="secondary"   disabled>Secondary</Button>
      <Button variant="destructive" disabled>Destructive</Button>
    </div>
  ),
};

export const WithIcons: StoryObj<ButtonProps> = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button
        variant="primary"
        leftIcon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        }
      >
        Download
      </Button>
      <Button
        variant="secondary"
        rightIcon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        }
      >
        Continue
      </Button>
    </div>
  ),
};

export const FullWidth: StoryObj<ButtonProps> = {
  render: () => (
    <div style={{ width: '320px' }}>
      <Button variant="primary" fullWidth>Full Width Button</Button>
    </div>
  ),
};
