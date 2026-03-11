# Sapra.AI Design System

A production-ready component library and design token system for Sapra.AI.
Built with React 18 + TypeScript strict mode + CSS Custom Properties.

---

## Quick Start

### 1. Import the CSS foundations

Add these imports to your root stylesheet or `index.ts`:

```css
/* In your global CSS file */
@import './design-system/foundations/variables.css';
@import './design-system/foundations/reset.css';
@import './design-system/foundations/typography.css';
```

### 2. Use tokens in TypeScript

```ts
import { colorPrimitives, spacing, typeScale } from './design-system/tokens';

// Use in inline styles
const myStyle = {
  backgroundColor: 'var(--color-brand-primary)',
  padding: 'var(--space-4)',
};
```

### 3. Use components

```tsx
import { Button, Input, Card, Badge } from './design-system/components';

function MyPage() {
  return (
    <Card>
      <Card.Header>Hello, Sapra.AI</Card.Header>
      <Card.Body>
        <Input label="Email" placeholder="you@example.com" />
        <Button variant="primary" size="md">Get Started</Button>
      </Card.Body>
    </Card>
  );
}
```

---

## Project Structure

```
design-system/
├── tokens/
│   ├── colors.ts         # Color primitives + semantic aliases (light & dark)
│   ├── typography.ts     # Font families, sizes, weights, line-heights
│   ├── spacing.ts        # 4px-based spacing scale
│   ├── radius.ts         # Border radius tokens + semantic aliases
│   ├── shadows.ts        # Box shadows, glow effects, semantic aliases
│   ├── motion.ts         # Animation durations, easing curves, transitions
│   └── index.ts          # Re-export barrel
│
├── components/
│   ├── Button/           # Primary, Secondary, Ghost, Outline, Destructive, Link
│   ├── Input/            # Text input with label, helper, error, adornments
│   ├── Badge/            # Solid, Subtle, Outline × Brand, Success, Warning, Error, Info, Neutral
│   ├── Card/             # Elevated, Outlined, Filled, Ghost — compound (Header/Body/Footer)
│   ├── Modal/            # Accessible dialog with focus trap — compound (Header/Body/Footer)
│   ├── Tooltip/          # Hover/focus tooltip with 8 placement options
│   ├── Avatar/           # Image/initials/icon fallback, status indicator, AvatarGroup
│   ├── Dropdown/         # Keyboard-navigable menu with icons, separators, destructive items
│   ├── Toggle/           # Accessible switch with controlled/uncontrolled modes
│   ├── Checkbox/         # Checkbox with indeterminate state, error, helper text
│   ├── Tabs/             # Line, Enclosed, Pills — keyboard navigation, panel support
│   ├── Sidebar/          # Collapsible nav sidebar with sections, nested items, header/footer
│   └── index.ts          # Re-export barrel
│
├── foundations/
│   ├── variables.css     # All tokens as CSS custom properties (light + dark mode)
│   ├── reset.css         # Modern CSS reset + keyframe animations
│   └── typography.css    # Utility classes for the type scale
│
├── DECISIONS.md          # Design decision log
└── README.md             # This file
```

---

## Theming

### Light mode (default)

Nothing required — light mode is the default.

### Dark mode via attribute

```html
<html data-theme="dark">
```

### Dark mode via OS preference

Automatically applied when `[data-theme]` is not set and the user's OS is in dark mode.

### Switching themes programmatically

```ts
function setTheme(theme: 'light' | 'dark') {
  document.documentElement.setAttribute('data-theme', theme);
}
```

---

## Design Tokens

### Color Tokens

All colors are available as CSS custom properties:

```css
/* Brand */
--color-brand-primary       /* Primary CTA color */
--color-brand-primary-hover
--color-brand-accent        /* Cyan accent */

/* Text */
--color-text-primary
--color-text-secondary
--color-text-tertiary
--color-text-disabled
--color-text-inverse
--color-text-on-brand       /* Text on brand-colored backgrounds */

/* Background */
--color-bg-default
--color-bg-subtle
--color-bg-muted

/* Surface */
--color-surface-default     /* Base surface (cards, modals) */
--color-surface-raised      /* Elevated surface */
--color-surface-overlay     /* Overlay panels */

/* Border */
--color-border-default
--color-border-focus        /* Focus ring color */
--color-border-error

/* Semantic */
--color-success
--color-warning
--color-error
--color-info
```

### Spacing

Uses a 4px base unit:

```css
--space-1   /* 4px  */
--space-2   /* 8px  */
--space-3   /* 12px */
--space-4   /* 16px */
--space-6   /* 24px */
--space-8   /* 32px */
--space-12  /* 48px */
```

### Typography

Named type scale:

```css
.text-display     /* 48px, bold, tight */
.text-heading-xl  /* 36px, bold */
.text-heading-lg  /* 30px, semibold */
.text-heading-md  /* 24px, semibold */
.text-heading-sm  /* 20px, semibold */
.text-body-lg     /* 18px, regular */
.text-body-md     /* 16px, regular */
.text-body-sm     /* 14px, regular */
.text-label       /* 14px, medium */
.text-caption     /* 12px, regular */
.text-code        /* 14px, mono */
```

---

## Component Reference

### Button

```tsx
<Button
  variant="primary"       // 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive' | 'link'
  size="md"               // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  isLoading={false}
  leftIcon={<Icon />}
  rightIcon={<Icon />}
  fullWidth={false}
  iconOnly={false}
  disabled={false}
>
  Click me
</Button>
```

### Input

```tsx
<Input
  label="Email address"
  placeholder="you@example.com"
  helperText="We'll never share your email."
  error="This field is required."
  size="md"               // 'sm' | 'md' | 'lg'
  variant="default"       // 'default' | 'filled'
  isLoading={false}
  isSuccess={false}
  leftAdornment={<SearchIcon />}
  rightAdornment={<ClearIcon />}
  fullWidth
/>
```

### Badge

```tsx
<Badge
  variant="subtle"        // 'solid' | 'subtle' | 'outline'
  color="success"         // 'brand' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
  size="md"               // 'sm' | 'md' | 'lg'
>
  New
</Badge>

// Dot indicator
<Badge color="success" dot />
```

### Card

```tsx
<Card variant="elevated" padding="md" interactive onClick={handleClick}>
  <Card.Header>Title</Card.Header>
  <Card.Body>Content goes here</Card.Body>
  <Card.Footer align="right">
    <Button variant="ghost">Cancel</Button>
    <Button variant="primary">Confirm</Button>
  </Card.Footer>
</Card>
```

### Modal

```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  size="md"               // 'sm' | 'md' | 'lg' | 'xl' | 'full'
  aria-labelledby="modal-title"
>
  <Modal.Header showClose>
    <span id="modal-title">Confirm Action</span>
  </Modal.Header>
  <Modal.Body>
    Are you sure you want to proceed?
  </Modal.Body>
  <Modal.Footer>
    <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
    <Button variant="primary">Confirm</Button>
  </Modal.Footer>
</Modal>
```

### Tooltip

```tsx
<Tooltip content="Save changes" placement="top">
  <Button variant="ghost" iconOnly aria-label="Save">
    <SaveIcon />
  </Button>
</Tooltip>
```

### Avatar

```tsx
// Image
<Avatar src="/avatar.jpg" alt="Jane Doe" size="md" status="online" />

// Initials fallback
<Avatar initials="JD" size="lg" variant="circle" />

// Group
<AvatarGroup max={3} size="sm">
  <Avatar src="/a.jpg" alt="User A" />
  <Avatar src="/b.jpg" alt="User B" />
  <Avatar src="/c.jpg" alt="User C" />
  <Avatar src="/d.jpg" alt="User D" />
</AvatarGroup>
```

### Toggle

```tsx
// Controlled
<Toggle
  checked={enabled}
  onChange={setEnabled}
  label="Enable notifications"
  helperText="We'll send you a daily digest."
  size="md"
/>

// Uncontrolled
<Toggle defaultChecked label="Dark mode" />
```

### Checkbox

```tsx
<Checkbox
  label="Accept terms and conditions"
  helperText="Read our terms before accepting."
  checked={accepted}
  onChange={(checked) => setAccepted(checked)}
  error="You must accept to continue."
/>

// Indeterminate state
<Checkbox indeterminate label="Select all" />
```

### Tabs

```tsx
<Tabs
  variant="line"          // 'line' | 'enclosed' | 'pills'
  size="md"
  tabs={[
    { key: 'overview',  label: 'Overview' },
    { key: 'analytics', label: 'Analytics', badge: <Badge>3</Badge> },
    { key: 'settings',  label: 'Settings', disabled: true },
  ]}
  panels={{
    overview:  <OverviewPanel />,
    analytics: <AnalyticsPanel />,
    settings:  <SettingsPanel />,
  }}
  activeKey={activeTab}
  onChange={setActiveTab}
/>
```

### Dropdown

```tsx
<Dropdown
  trigger={<Button variant="secondary">Options</Button>}
  placement="bottom-start"
  items={[
    { key: 'edit',   label: 'Edit',   icon: <EditIcon /> },
    { key: 'copy',   label: 'Copy',   icon: <CopyIcon />, suffix: '⌘C' },
    { key: 'sep',    label: '',       separator: true },
    { key: 'delete', label: 'Delete', icon: <TrashIcon />, destructive: true },
  ]}
  onSelect={(key) => handleAction(key)}
/>
```

### Sidebar

```tsx
<Sidebar
  sections={[
    {
      key: 'main',
      items: [
        { key: 'dashboard', label: 'Dashboard', icon: <HomeIcon /> },
        { key: 'chat',      label: 'Chat',      icon: <ChatIcon />, badge: <Badge color="brand" size="sm">5</Badge> },
      ],
    },
    {
      key: 'settings',
      title: 'Settings',
      items: [
        { key: 'profile',   label: 'Profile',  icon: <UserIcon /> },
        { key: 'api-keys',  label: 'API Keys', icon: <KeyIcon /> },
      ],
    },
  ]}
  activeKey="dashboard"
  onNavigate={(key) => navigate(key)}
  collapsed={isCollapsed}
  header={<SapraBrand />}
  footer={<UserProfile />}
/>
```

---

## Accessibility

All components implement:

- **Focus management** — visible focus rings using `box-shadow` (more cross-browser compatible than `outline`)
- **ARIA roles** — semantic roles on all interactive elements
- **Keyboard navigation** — full keyboard support (Enter, Space, Arrow keys, Escape, Tab)
- **Screen reader support** — `aria-label`, `aria-describedby`, `aria-live` where needed
- **Reduced motion** — all animations disabled when `prefers-reduced-motion: reduce`

---

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- No IE11 support

---

## Contributing

1. All colors must use CSS custom properties (`var(--color-*)`) — no hardcoded hex values in JSX
2. All spacing must use CSS custom properties (`var(--space-*)`)
3. New components must include `.types.ts` with TypeScript interfaces
4. Accessibility requirements are non-negotiable
5. Document design decisions in `DECISIONS.md`
