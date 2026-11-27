# VISUALCODE — Design System & Component Specification

**Document Version:** 1.0.0  
**Design Tokens & Component Architecture**  
**Design Principles:** Structural, Editorial, Brutalist Precision, Kinetic Accents  

---

## 1. Color System & Contrast Strategy

The color palette is anchored in our three primary brand tones and expanded into a high-contrast, functional technical scale. Every foreground/background pairing meets or exceeds **WCAG 2.1 AA/AAA standards** (minimum 4.5:1 for body copy, 3:1 for large display titles and interactive UI boundaries).

```
                      PRIMARY TRIAD
┌───────────────────┬───────────────────┬───────────────────┐
│     GRAPHITE      │     OFF-WHITE     │   ELECTRIC LIME   │
│     #101211       │      #F3F2ED      │      #C5F467      │
│  (Base Canvas)    │  (Primary Text)   │ (Kinetic Action)  │
└───────────────────┴───────────────────┴───────────────────┘
```

### 1.1 Complete Color Token Palette

| Token Name | Hex Code | HSL Equivalent | Semantic Purpose & Usage | Contrast vs #101211 |
| :--- | :--- | :--- | :--- | :--- |
| `color-graphite-950` | `#0B0C0B` | `120, 7%, 5%` | Ultra-deep canvas backdrops, footer well | Baseline |
| `color-graphite-900` | `#101211` | `150, 6%, 7%` | **Primary Brand Base Canvas** | 1.0:1 |
| `color-graphite-850` | `#161917` | `140, 6%, 9%` | Elevated surface panels, card matrices | 1.2:1 |
| `color-graphite-800` | `#1D211F` | `150, 6%, 12%` | Interactive hover states, active row states | 1.5:1 |
| `color-graphite-700` | `#2A302D` | `154, 7%, 18%` | Primary structural hairline borders (high-vis) | 2.3:1 |
| `color-graphite-600` | `#3F4743` | `152, 6%, 26%` | Subtle dividers, inactive toggle boundaries | 3.5:1 |
| `color-muted-500` | `#707672` | `144, 3%, 45%` | Tertiary metadata, inactive timestamps | 4.8:1 (AA Normal) |
| `color-muted-400` | `#9EA5A0` | `137, 4%, 64%` | Secondary body text, caption specifications | 7.9:1 (AAA) |
| `color-offwhite-200` | `#D9D8D2` | `50, 7%, 84%` | Monospace spec readouts, secondary headers | 13.5:1 (AAA) |
| `color-offwhite-100` | `#F3F2ED` | `50, 20%, 94%` | **Primary Brand Typography**, high-light text | 16.8:1 (AAA) |
| `color-lime-500` | `#C5F467` | `80, 87%, 68%` | **Primary Action / Accent**, focus states, badges | 15.2:1 (AAA vs #101211) |
| `color-lime-400` | `#D4F78B` | `80, 89%, 76%` | Hover state for Electric Lime interactive triggers | 16.5:1 (AAA vs #101211) |
| `color-lime-900` | `#1E2B0D` | `83, 54%, 11%` | Lime-tinted badges / active code surface | Muted accent |
| `color-danger` | `#FF4D4D` | `0, 100%, 65%` | Error telemetry, validation alerts | 6.8:1 |

---

## 2. Typography Specification

VisualCode uses three specialized typefaces, each assigned a precise architectural duty.

```
┌─────────────────┬──────────────────────┬──────────────────────────────────┐
│ TYPEFACE        │ PRIMARY ROLES        │ KEY ATTRIBUTES                   │
├─────────────────┼──────────────────────┼──────────────────────────────────┤
│ Space Grotesk   │ H1, H2, H3, Displays │ Deep ink traps, geometric cut,   │
│                 │ & Section Statements │ architectural presence           │
├─────────────────┼──────────────────────┼──────────────────────────────────┤
│ Inter           │ Body Copy, Prose,    │ High x-height, neutral cadence,  │
│                 │ Feature Descriptions │ pristine multi-device legibility │
├─────────────────┼──────────────────────┼──────────────────────────────────┤
│ IBM Plex Mono   │ Metadata, Badges,    │ Technical authority, strict cell │
│                 │ Coordinates, Indices │ alignment, algorithmic flavor    │
└─────────────────┴──────────────────────┴──────────────────────────────────┘
```

### 2.1 Typographic Scale & Modular Tokens

| Scale Token | Font Family | Size (Desktop / Mobile) | Line Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-2xl` | Space Grotesk | `clamp(3.5rem, 8vw, 6.75rem)` | 0.95 | `-0.035em` | 700 (Bold) |
| `display-xl` | Space Grotesk | `clamp(2.75rem, 5.5vw, 4.75rem)`| 1.02 | `-0.03em` | 600 (Semibold) |
| `heading-lg` | Space Grotesk | `clamp(2rem, 3.5vw, 3rem)` | 1.1 | `-0.025em` | 600 (Semibold) |
| `heading-md` | Space Grotesk | `clamp(1.5rem, 2.5vw, 2rem)` | 1.2 | `-0.02em` | 500 (Medium) |
| `heading-sm` | Space Grotesk | `1.25rem` (20px) | 1.3 | `-0.015em` | 500 (Medium) |
| `body-lg` | Inter | `1.125rem` (18px) | 1.65 | `-0.011em` | 300 / 400 |
| `body-base` | Inter | `1.0rem` (16px) | 1.6 | `-0.011em` | 400 (Regular) |
| `body-sm` | Inter | `0.875rem` (14px) | 1.55 | `0` | 400 (Regular) |
| `mono-code` | IBM Plex Mono | `0.875rem` (14px) | 1.5 | `+0.02em` | 400 / 500 |
| `mono-badge` | IBM Plex Mono | `0.75rem` (12px) | 1.2 | `+0.06em` | 500 (Medium) |
| `mono-micro` | IBM Plex Mono | `0.6875rem` (11px) | 1.1 | `+0.08em` | 500 (Uppercase) |

---

## 3. Spatial System & Structural Grid

### 3.1 4px / 8px Spatial Scale
All padding, margin, gaps, and heights snap strictly to an 8px base rhythm (with 4px for micro-adjustments).

- `space-1`: `4px`
- `space-2`: `8px`
- `space-3`: `12px`
- `space-4`: `16px`
- `space-6`: `24px`
- `space-8`: `32px`
- `space-12`: `48px`
- `space-16`: `64px`
- `space-20`: `80px`
- `space-24`: `96px`
- `space-32`: `128px`

### 3.2 Viewport Containers & Layout Rules
- **Full Bleed Canvas:** `w-full` max width with continuous edge hairlines.
- **Master Grid Container:** `max-w-7xl` (1280px) and `max-w-[1440px]` with fluid side gutters (`px-4 sm:px-8 lg:px-12`).
- **Column Architecture:**
  - Desktop: 12-column asymmetric or 4-column equal modular grid.
  - Tablet: 6-column modular grid.
  - Mobile: Single-column or 2-column condensed technical grid.
- **Hairline Border Rules:**
  - Structural lines use `1px solid rgba(243, 242, 237, 0.12)`.
  - Active/focused dividers transition to `rgba(197, 244, 103, 0.6)`.

---

## 4. Surface, Borders & Elevation (Anti-Glassmorphism)

VisualCode completely removes soft blurry cards and floating dropshadows. Instead, elevation and focus are conveyed through **tactile boundary stepping**:

```
[Level 0] Canvas Background (#101211)
   └── [Level 1] Surface Panel (#161917) + 1px Border (rgba(243, 242, 237, 0.12))
         └── [Level 2] Active Row / Interactive Slot (#1D211F) + 1px Border (#C5F467)
```

- **Surface Level 0 (Canvas):** `#101211`
- **Surface Level 1 (Modular Cells):** `#161917` with hairline rule `border border-white/10`
- **Surface Level 2 (Active/Hover Cells):** `#1D211F` with lime border accent
- **Corner Radii Tokens:**
  - `rounded-none`: Default for all structural grid cells, tables, and borders (architectural sharpness).
  - `rounded-sm`: `2px` (used selectively on micro-tags and badges).
  - `rounded-md`: `4px` (used on input fields and action buttons to ensure ergonomic affordance without becoming "bubbly").
  - *`rounded-full` is strictly prohibited except for live status beacon dots.*

---

## 5. Component Specifications & Tokens

### 5.1 Buttons (`<Button />`)

#### A. Primary Action (`variant="primary"`)
- **Background:** `#C5F467` (Electric Lime)
- **Text:** `#101211` (Graphite 900), `Space Grotesk`, 600 weight, `text-sm`, uppercase tracking `+0.04em`
- **Padding:** `py-3 px-6`
- **Corners:** `rounded-sm` (2px)
- **Border:** `1px solid #C5F467`
- **Hover State:** Background `#D4F78B`, subtle upward displacement `-1px`, hard drop shadow `2px 2px 0px #101211`
- **Active State:** Displace `0px`, zero shadow
- **Icon Pairing:** Lucide `ArrowUpRight` (16px, stroke 2px)

#### B. Secondary Technical Outline (`variant="outline"`)
- **Background:** `transparent`
- **Text:** `#F3F2ED` (Off-white), `IBM Plex Mono`, 500 weight, `text-xs`, uppercase tracking `+0.05em`
- **Padding:** `py-3 px-5`
- **Corners:** `rounded-sm` (2px)
- **Border:** `1px solid rgba(243, 242, 237, 0.25)`
- **Hover State:** Border `#C5F467`, Text `#C5F467`, Background `rgba(197, 244, 103, 0.05)`

#### C. Editorial Monospace Link (`variant="mono-link"`)
- **Background:** `none`, zero border
- **Text:** `#9EA5A0`, `IBM Plex Mono`, `text-xs`, uppercase
- **Hover State:** Text `#C5F467`, animated underline slide-in

---

### 5.2 Technical Badges & Status Indicators (`<StatusBadge />`)

```
[ ● SYSTEM: OPERATIONAL ]   [ 01 // ARCHITECTURE ]   [ SPEC: NEXT.JS 15 ]
```

- **Live Status Badge:**
  - Container: `inline-flex items-center gap-2 px-2.5 py-1 bg-graphite-850 border border-white/10 rounded-sm`
  - Kinetic Dot: `w-2 h-2 rounded-full bg-lime-500 animate-pulse`
  - Text: `IBM Plex Mono`, `text-xs`, `#F3F2ED`, tracking `+0.06em`
- **Section Index Label:**
  - Text: `[01 // CAPABILITIES]`, `IBM Plex Mono`, `text-lime-500 text-xs font-mono font-medium tracking-widest`

---

### 5.3 Service & Capability Modular Cells (`<CapabilityCard />`)

Instead of identical rounded white/purple cards, capabilities are rendered as an **Asymmetric Architectural Matrix**:
- **Grid Layout:** 2x2 or staggered multi-row ledger.
- **Top Bar:** Monospace Service Number (`01 / WEB PLATFORMS`) + Technology Classification Tags.
- **Title:** `Space Grotesk`, `text-2xl font-semibold text-offwhite-100`.
- **Narrative:** `Inter`, `text-muted-400 text-sm leading-relaxed`.
- **Technical Specs List:** Monospaced architectural stack badges (e.g., `Distributed Edge`, `Type-Safe GraphQL`, `Next.js App Router`).
- **Interactive State:** Hovering cell changes border from `border-white/10` to `border-lime-500/60`, background elevates from `#161917` to `#1D211F`, corner coordinate marker pulses.

---

### 5.4 The Technical Process Ledger (`<ProcessMatrix />`)

The engineering process is rendered as a chronological pipeline or blueprint ledger:
- **Index:** `PHASE 01 // DECONSTRUCTION & ARCHITECTURE`
- **Telemetry Bar:** Estimated sprint cadence, deliverables manifest.
- **Structural Dividers:** Hairlines dividing Phase 01 to 04 with active step indicator.
- **Details:** High-density bullet list of exact technical deliverables (e.g., *Domain-Driven Schema Design*, *Zero-Trust Security Blueprint*, *Lighthouse 98+ Guarantee*).

---

### 5.5 Form Controls & Inquiry Terminal (`<TerminalInput />`)

- **Container:** Dark terminal well (`#0B0C0B`) bordered with `1px solid rgba(243, 242, 237, 0.15)`.
- **Label:** `IBM Plex Mono`, `text-xs uppercase text-muted-400 mb-1 block`.
- **Field:**
  - Background: `#101211`
  - Text: `#F3F2ED`, `Space Grotesk`, `text-base`
  - Border: `1px solid rgba(243, 242, 237, 0.18)`
  - Focus Ring: `border-lime-500 outline-none ring-1 ring-lime-500/30`
  - Placeholder: `#505652`, `IBM Plex Mono text-xs`

---

## 6. Iconography Standards

VisualCode exclusively uses **Lucide React** configured to match the geometric sharpness of the brand:
- **Stroke Width:** Strictly `1.5px` (default) or `1.25px` (for oversized icons). Avoid heavy 2.5px strokes.
- **Bounding Boxes:** `16px` for inline metadata, `20px` for buttons, `28px` for major section anchors.
- **Palette:** Default `text-offwhite-100` or `text-muted-400`. Changes to `text-lime-500` on active interaction.
- **Icon Catalog Archetypes:**
  - Navigation / Links: `ArrowUpRight`, `ArrowRight`, `CornerDownRight`
  - Architecture: `Layers`, `Cpu`, `Terminal`, `Code2`, `Boxes`, `Database`, `Network`
  - System Telemetry: `Activity`, `CheckCircle2`, `Sliders`, `Globe`, `ShieldCheck`

---

## 7. Motion Tokens & Physics Parameters

All animations are orchestrated via **Motion for React** (`framer-motion` / `motion`):

```ts
export const motionTokens = {
  // Mechanical spring for micro-interactions (buttons, hovers)
  springSnappy: {
    type: "spring",
    stiffness: 450,
    damping: 30,
    mass: 0.8,
  },
  // Smooth architectural reveal for panels and content rows
  springGentle: {
    type: "spring",
    stiffness: 220,
    damping: 24,
    mass: 1,
  },
  // Exact ease-out for opacity fades and hairline line drawings
  easeEditorial: [0.16, 1, 0.3, 1], // Cubic bezier
  durationFast: 0.18,
  durationMedium: 0.35,
  durationSlow: 0.65,
};
```

### Motion Guardrails:
- Respect `prefers-reduced-motion: reduce`.
- Never use spinning or wobbling novelty effects.
- Limit transform motion to `y: 12px -> 0px` and `opacity: 0 -> 1`.
- Line draws (`pathLength` or `scaleX: 0 -> 1`) must anchor from top-left.

---

## 8. Tailwind CSS Configuration Blueprint

```typescript
// tailwind.config.ts token export mapping
export const visualCodeTheme = {
  colors: {
    graphite: {
      950: '#0B0C0B',
      900: '#101211', // Brand Base
      850: '#161917', // Surface Card
      800: '#1D211F', // Surface Hover
      700: '#2A302D', // Hairline Border
      600: '#3F4743',
    },
    offwhite: {
      100: '#F3F2ED', // Primary Text
      200: '#D9D8D2',
    },
    lime: {
      400: '#D4F78B',
      500: '#C5F467', // Primary Accent
      900: '#1E2B0D',
    },
    muted: {
      400: '#9EA5A0',
      500: '#707672',
    }
  },
  fontFamily: {
    display: ['var(--font-space-grotesk)', 'sans-serif'],
    body: ['var(--font-inter)', 'sans-serif'],
    mono: ['var(--font-ibm-plex-mono)', 'monospace'],
  },
  borderWidth: {
    hairline: '1px',
  }
};
```
