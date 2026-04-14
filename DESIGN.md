# Design Brief — Facility Management Field App

**Purpose**: Mobile-first operational companion for field workers managing hard and soft facility services. Designed for gloved hands, poor outdoor lighting, and quick decision-making.

## Visual Direction

**Tone**: Utilitarian-industrial. Confidence through clarity. Zero decoration.

**Differentiation**: Card-based work order layout with priority color bars. Hard vs. soft service badges. High contrast design for outdoor readability. Bottom navigation for one-handed access.

## Color Palette

| Token | Light | Dark |
|-------|-------|------|
| Primary (Deep Blue) | oklch(0.42 0.18 260) | oklch(0.65 0.22 260) |
| Accent (Warm Amber) | oklch(0.65 0.22 40) | oklch(0.65 0.22 40) |
| Destructive (Red Alert) | oklch(0.55 0.22 25) | oklch(0.65 0.19 22) |
| Background | oklch(0.98 0 0) | oklch(0.11 0 0) |
| Foreground | oklch(0.15 0 0) | oklch(0.92 0 0) |
| Border | oklch(0.88 0 0) | oklch(0.25 0 0) |

## Typography

| Role | Font | Scale | Weight |
|------|------|-------|--------|
| Display | Space Grotesk | 16–24px | 600–700 |
| Body | Plus Jakarta Sans | 14–16px | 400–600 |
| Mono | JetBrains Mono | 12–14px | 400–600 |

## Elevation & Depth

- **Cards**: `border-border` + `shadow-field-card` (2px offset, 8px blur)
- **Elevated containers**: `shadow-elevated` (8px offset, 16px blur)
- **Flat components**: No shadow, minimal border
- **Interactive states**: `ring` primary color (deep blue) on focus

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card border-b border-border` | Top chrome, title, filters |
| Content Area | `bg-background` | Card-based work order list |
| Work Order Card | `bg-card border border-border shadow-field-card` | Primary interaction surface |
| Bottom Navigation | `bg-card border-t border-border` | 5 fixed tabs (50px height) |
| Footer/Actions | `bg-muted/30 py-4` | Secondary actions or status |

## Spacing & Rhythm

- **Grid**: 4px base unit
- **Gutter**: 16px (4 units)
- **Touch targets**: Minimum 44px height, 12px padding inside
- **Card padding**: 16px horizontal, 12px vertical
- **Field labels**: 2px letter spacing, 10px font size, uppercase

## Component Patterns

- **Work Order Cards**: Priority color bar (4px left edge) + status badge (top-right) + service type badge (left-aligned below title)
- **Status Badges**: `.status-badge` (tight padding, `rounded-sm`, semantic color)
- **Service Type**: Hard services = destructive red tint; soft services = secondary blue tint
- **Buttons**: `.btn-primary-field` (primary blue, 44px+ height, geometric typeface)

## Motion

- **Transitions**: `.transition-smooth` (0.3s cubic-bezier) on all interactive elements
- **No decorative animations**: Animation reserved for state changes only (focus rings, button hover)

## Constraints

- **No gradients**, **no blur effects**, **no excessive shadows** — prioritize legibility in bright outdoor light
- **4px border radius maximum** — geometric, structured look
- **High contrast AA+ throughout** — tested in both light and dark modes
- **Large touch targets** — 44–56px minimum height for buttons and interactive elements

## Signature Detail

Priority color bar (4px thick, left-aligned edge of work order cards) serves dual purpose: visual hierarchy marker + affordance indicating card state. Supports quick scanning at distance.

## Dark Mode Justification

Primary interaction mode for field use (reduces eye strain in poor lighting). Light mode available for office/admin contexts but not primary.
