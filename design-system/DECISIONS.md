# Sapra.AI Design System — Decision Log

This document records every significant design decision made during the construction
of the design system, including rationale and alternatives considered.

---

## Methodology

The Figma file `W2MC9fSJC5adK2nSNyxhR9` was inaccessible during this session due to
the absence of a `FIGMA_API_KEY` environment variable. As a result, all design decisions
were made based on:

1. **Industry conventions** for AI SaaS products (2024–2025 era)
2. **Visual analysis** of comparable products (Linear, Vercel, Raycast, Cursor, Perplexity)
3. **The product name "Sapra.AI"** — implying an AI-first, knowledge/intelligence product

When Figma access is restored, each section below should be revisited and overridden
with actual values from the file.

---

## D-001 · Brand Color Selection

**Decision:** Violet (#7C3AED, Tailwind violet-600) as the primary brand color.

**Rationale:**
- Violet/purple is the dominant color for AI products in 2024-2025 (Perplexity, Claude,
  Notion AI, GitHub Copilot, etc.) — it conveys intelligence, creativity, and trust.
- Provides sufficient contrast on both white and dark backgrounds (WCAG AA compliant).
- Differentiates from blue (too generic/corporate) and green (too associated with finance/health).

**Alternatives considered:**
- Indigo (#4F46E5) — too close to blue, less distinctive
- Electric blue — overused in tech SaaS
- Deep teal — common but lacks "AI" connotation

**Override when Figma is available:** Extract the primary CTA button color from the
Figma file and update `colorPrimitives.violet` accordingly.

---

## D-002 · Accent Color

**Decision:** Cyan (#06B6D4, Tailwind cyan-500) as the secondary accent.

**Rationale:**
- Cyan creates a violet+cyan gradient palette widely used in AI interfaces to suggest
  "electric intelligence" (glows, highlights, AI-generated content markers).
- Low saturation in muted states ensures it doesn't compete with the primary violet.

---

## D-003 · Neutral Color — Slate vs Gray

**Decision:** Slate (Tailwind slate-*) over Gray or Zinc.

**Rationale:**
- Slate has a subtle blue-cool undertone that complements violet without clashing.
- Pure gray (`gray-*`) feels too warm/neutral for an AI product.
- Zinc is slightly warmer than slate, less harmonious with violet.

---

## D-004 · Base Font — Inter

**Decision:** Inter as the primary typeface.

**Rationale:**
- Designed for screen readability, optimized at all font sizes.
- Free, widely available via Google Fonts.
- Industry standard for SaaS products — familiar, trustworthy.
- Variable font support allows all weights from a single file.

**Override when Figma is available:** Check the text styles panel in Figma for
actual `fontFamily` values and update `typography.ts` accordingly.

---

## D-005 · Monospace Font — JetBrains Mono

**Decision:** JetBrains Mono for code/monospace content.

**Rationale:**
- Superior legibility at small sizes with clear character differentiation (0/O, l/I/1).
- Modern aesthetic fitting an AI/developer-facing product.
- Free and open source.

---

## D-006 · Type Scale — 1.25 (Major Third)

**Decision:** 1.25 modular scale anchored at 16px, with manual adjustments.

**Rationale:**
- 1.25 produces a harmonious scale that doesn't grow too fast (unlike 1.5 "perfect fifth").
- Manual steps at 11px and 12px added for small labels/badges not covered by the math.
- Named scale (display → caption) preferred over numeric (text-5xl) for semantic clarity.

**Scale values (px):** 11, 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72

---

## D-007 · Spacing Base Unit — 4px

**Decision:** 4px base unit (2.5pt on retina).

**Rationale:**
- 4px base produces values (4, 8, 12, 16, 24, 32, 48…) that align with standard
  8-point grid while adding 4px half-steps for tight component internals.
- Compatible with Tailwind's default spacing scale (1 unit = 4px).

---

## D-008 · Border Radius Scale

**Decision:** Soft, rounded scale: xs=2px, sm=4px, md=8px, lg=12px, xl=16px.

**Rationale:**
- Modern AI products trend toward softer, more rounded interfaces vs sharp edges.
- md=8px for inputs and buttons provides a friendly but professional feel.
- xl=16px for cards and modals adds depth without looking toy-like.

**Component defaults:**
- Buttons: md (8px) — standard, professional
- Inputs: md (8px) — consistent with buttons
- Cards: xl (16px) — premium feel, more depth
- Modals: xl (16px) — consistent with cards
- Badges: full (9999px) — pill shape, universally adopted
- Tooltips: sm (4px) — compact, utilitarian

---

## D-009 · Shadow System

**Decision:** Multi-stop elevation shadow system with separate light/dark variants.

**Rationale:**
- Single-stop shadows look harsh; multi-stop (2 layers) creates realistic depth.
- Dark mode requires higher opacity shadows since dark backgrounds absorb light differently.
- Glow shadows (brand-sm, error-sm) for focus rings provide an "AI aesthetic" feel.

---

## D-010 · Component Architecture — Inline Styles (no Tailwind classes)

**Decision:** Components use inline `React.CSSProperties` referencing CSS custom
properties, NOT Tailwind classes.

**Rationale:**
- The design system must be Tailwind-agnostic — usable in projects without Tailwind.
- CSS custom properties are the correct portable format for design tokens.
- Inline styles + CSS variables give full theming control without build tool dependencies.
- Consumers can layer Tailwind on top but the system doesn't require it.

**Trade-offs:**
- No Tailwind PurgeCSS optimization — mitigated by the fact that tokens are in variables.css.
- Pseudo-class states (`:hover`) must be emulated via React `useState` — adds minor overhead
  but is unavoidable with inline styles and keeps component logic portable.

---

## D-011 · Compound Component Pattern

**Decision:** Card, Modal use compound components (Card.Header, Card.Body, Modal.Header, etc.)

**Rationale:**
- Compound components allow consumers to compose layouts without prop drilling.
- More explicit than slot-based systems, easier to understand and type.

---

## D-012 · Controlled vs Uncontrolled Components

**Decision:** All form inputs (Checkbox, Toggle) support both controlled and
uncontrolled usage via `checked`/`defaultChecked` pattern.

**Rationale:**
- Follows React's recommended pattern (mirrors native HTML inputs).
- Uncontrolled mode is useful for simple forms; controlled mode for complex state.

---

## D-013 · Accessibility Targets

**Decision:** WCAG 2.1 AA compliance as the baseline.

**Implementation:**
- All interactive elements have focus-visible styles (box-shadow focus ring).
- Modals implement focus trap + Escape key dismissal + body scroll lock.
- Tabs use ARIA tablist/tab/tabpanel roles with keyboard arrow navigation.
- Dropdown uses menu/menuitem roles with complete keyboard navigation.
- Toggle uses `role="switch"` with `aria-checked`.
- Checkbox uses native `<input type="checkbox">` (hidden, overlaid by custom visual).
- Tooltip uses `role="tooltip"` + `aria-describedby` linking.
- Avatar alt text required; initials fallback as accessible label.
- Sidebar items use `aria-current="page"` for active state.

---

## D-014 · Dark Mode Strategy

**Decision:** `[data-theme="dark"]` attribute on root element, with `prefers-color-scheme`
media query fallback.

**Rationale:**
- Attribute-based switching allows user preference override (e.g., dark theme by default
  even when OS is in light mode).
- `prefers-color-scheme` as fallback respects users who haven't explicitly set a preference.
- All dark mode values defined in `variables.css`, not in component files.

---

## D-015 · Missing Figma Data — Decisions to Revisit

The following items were inferred and MUST be verified against the Figma file:

| Token Category | Decision Made | Needs Verification |
|---------------|---------------|-------------------|
| Primary color | Violet-600 (#7C3AED) | Verify against Figma CTA button |
| Accent color | Cyan-500 (#06B6D4) | Verify against Figma highlights |
| Body font | Inter | Verify against Figma text styles |
| Font sizes | 11-72px scale | Verify all text node sizes |
| Spacing base | 4px | Verify against auto-layout gaps |
| Border radius | 8px for inputs/buttons | Verify against component shapes |
| Shadow style | Multi-layer Tailwind-style | Verify against Figma effects |
| Card padding | 16px (md) default | Verify against Figma component padding |
| Sidebar width | 260px | Verify against Figma layout frames |
| Component names | Standard naming | Verify against Figma component names |

---

*Last updated: 2026-03-11*
*Author: Automated design system generator*
*Figma file: W2MC9fSJC5adK2nSNyxhR9 (access required for verification)*
