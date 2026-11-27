# VISUALCODE — Technical Architecture & Implementation Plan

**Document Version:** 1.0.0  
**Stack Specification:** Next.js (App Router), TypeScript, Tailwind CSS, Motion for React, Lucide React  
**Architecture Role:** Lead Frontend Architect & Systems Engineer  
**Status:** Architectural Plan Complete — Awaiting Approval to Begin Implementation  

---

## 1. Technical Stack & Architectural Rationale

VisualCode's web platform is engineered for maximum client-side performance, zero layout shift (CLS), pristine accessibility (WCAG 2.1 AA/AAA), and fluid 60fps micro-interactions.

```
┌─────────────────────────────────────────────────────────────┐
│                    NEXT.JS APP ROUTER                       │
│      React Server Components (RSC) + Selective Hydration    │
├──────────────────────────────┬──────────────────────────────┤
│ TAILWIND CSS                 │ MOTION FOR REACT             │
│ Zero-runtime design tokens,  │ Hardware-accelerated GPU     │
│ custom typography & scales   │ springs, stagger orchestrator│
├──────────────────────────────┼──────────────────────────────┤
│ TYPESCRIPT (STRICT)          │ LUCIDE REACT                 │
│ 100% type-safe interfaces    │ 1.5px geometric vector icons │
└──────────────────────────────┴──────────────────────────────┘
```

### 1.1 Technology Choices & Core Responsibilities

1. **Next.js (App Router / Static Export / Edge Ready):**
   - **Static Generation with Incremental Hydration:** Guarantees sub-100ms First Contentful Paint (FCP).
   - **`next/font/google`:** Zero layout shift (CLS: 0.0) by pre-baking variable font subsets (`Space Grotesk`, `Inter`, and `IBM Plex Mono`).
   - **Built-in Metadata API:** Rich OpenGraph, Twitter Card, canonical URLs, and JSON-LD schema generation.
2. **TypeScript (Strict Mode):**
   - Strict null checks, exhaustive union checking, strongly typed design tokens, and modular component props.
3. **Tailwind CSS:**
   - Atomic styling with custom color tokens (`graphite`, `offwhite`, `lime`), customized font families, custom hairlines, and zero CSS runtime overhead.
4. **Motion for React (`motion` / `framer-motion`):**
   - Granular spring physics for interactive elements.
   - `whileInView` viewport detection with `viewport: { once: true, margin: "-50px" }`.
   - Native integration with `useReducedMotion` to automatically disable transforms for accessibility.
5. **Lucide React:**
   - Unified 1.5px stroke vector icons matching the engineering aesthetic.

---

## 2. Directory Structure & Code Organization

The project will follow a modular, domain-driven structure within `/src`:

```
c:\Users\ADVAN\Documents\VisualCodev2/
├── public/
│   ├── favicon.ico
│   ├── site.webmanifest
│   └── og-image.png
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root HTML, fonts, global metadata
│   │   ├── page.tsx                # Composition of landing page sections
│   │   ├── globals.css             # Tailwind base, font variables, custom scrollbars
│   │   └── robots.ts / sitemap.ts  # SEO indexation
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Sticky technical header with live status
│   │   │   ├── Footer.tsx          # Atelier colophon, coordinates, copyright
│   │   │   ├── Container.tsx       # Standardized grid container
│   │   │   └── MobileNav.tsx       # Accessible mobile overlay drawer
│   │   ├── ui/
│   │   │   ├── Button.tsx          # Primary Lime, Outline, Monospace link
│   │   │   ├── StatusBadge.tsx     # Pulsing live indicator, coordinate tags
│   │   │   ├── SectionHeader.tsx   # Standardized index + broadsheet title
│   │   │   ├── HairlineDivider.tsx # Precision 1px grid separator
│   │   │   ├── CodeTag.tsx         # Monospace tech badges
│   │   │   └── Input.tsx           # Terminal-style form input & textarea
│   │   └── sections/
│   │       ├── Hero.tsx            # Monumental broadsheet manifesto & spec sheet
│   │       ├── TelemetryStrip.tsx  # Engineering truth ticker & benchmarks
│   │       ├── Capabilities.tsx    # 4-pillar asymmetric interactive matrix
│   │       ├── Philosophy.tsx      # Atelier standard vs generic agency ledger
│   │       ├── Methodology.tsx     # 4-phase technical roadmap & deliverables
│   │       ├── StackIndex.tsx      # Interactive filterable architecture table
│   │       └── InquiryTerminal.tsx # Interactive project scope & contact intake
│   ├── data/
│   │   ├── capabilities.ts         # Structured data for 4 core pillars
│   │   ├── methodology.ts          # 4-phase engineering lifecycle data
│   │   ├── stack.ts                # Verified technology specifications
│   │   └── navigation.ts           # Header and footer links
│   ├── hooks/
│   │   ├── useScrollSpy.ts         # Active section coordinate tracking
│   │   └── useReducedMotion.ts     # Reduced motion preference detection
│   ├── lib/
│   │   ├── utils.ts                # clsx + twMerge utility function
│   │   └── motion.ts               # Centralized Motion spring presets
│   └── types/
│       └── index.ts                # Complete TypeScript domain contracts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── next.config.mjs
```

---

## 3. Component Architecture & State Management

### 3.1 Design Principles
- **Islands of Interactivity:** The vast majority of copy and layout renders via Server Components for instant SSR. Motion and interactive controls (accordions, tabs, form controls) are encapsulated in lightweight `"use client"` micro-components.
- **Composition over Inheritance:** High composability using polymorphic `asChild` patterns or explicit slot rendering.
- **Zero Prop Drilling:** Shared UI state (such as the selected stack category or active inquiry scope) uses local component state or URL hash parameters.

### 3.2 Key Component Contracts (TypeScript)

#### Button Component Contract
```typescript
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'mono-link';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}
```

#### Capability Module Contract
```typescript
export interface CapabilityPillar {
  id: string;
  index: string;           // e.g. "01"
  title: string;           // e.g. "Distributed Web Platforms"
  tagline: string;
  description: string;
  technologies: string[];  // e.g. ["Next.js 15", "TypeScript", "Edge ISR"]
  deliverables: {
    title: string;
    detail: string;
  }[];
}
```

#### Inquiry Terminal State Contract
```typescript
export interface InquiryState {
  selectedDisciplines: ('web' | 'mobile' | 'custom-software' | 'innovation')[];
  timeline: 'urgent' | 'standard' | 'enterprise';
  clientName: string;
  clientEmail: string;
  technicalObjectives: string;
  status: 'idle' | 'submitting' | 'success' | 'error';
}
```

---

## 4. Performance, SEO & Accessibility Strategy

### 4.1 Performance Targets (Lighthouse Benchmarks)
- **Performance:** ≥ 95
- **Accessibility:** 100
- **Best Practices:** 100
- **SEO:** 100
- **Core Web Vitals Budget:**
  - Largest Contentful Paint (LCP): `< 1.2s`
  - First Input Delay / Interaction to Next Paint (INP): `< 50ms`
  - Cumulative Layout Shift (CLS): `0.00`

### 4.2 Font Loading & Optimization
Fonts will be loaded using `next/font/google` in `src/app/layout.tsx`:
```typescript
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500'],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});
```

### 4.3 Accessibility (a11y) Discipline
- **Keyboard Navigation:** High-contrast Electric Lime focus ring (`outline: 2px solid #C5F467; outline-offset: 3px`) on all interactive buttons, links, and form fields.
- **Screen Reader Support:** Accessible semantic HTML tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`). Clear `aria-label` attributes for icon-only buttons.
- **Color Contrast:** All body text provides minimum 7.9:1 contrast ratio against the graphite background.

---

## 5. Phased Implementation Roadmap

Once the design direction and technical plan are approved, implementation will proceed in orderly, testable phases:

```
[ Phase 1: Foundation & Tooling ]
  ├── Initialize Next.js 14/15 + TypeScript + Tailwind CSS
  ├── Configure tailwind.config.ts with custom tokens
  ├── Set up next/font integration and global styles
  └── Configure ESLint and strict TypeScript settings

[ Phase 2: Design System & Primitive Components ]
  ├── Implement Button, StatusBadge, SectionHeader, Hairlines
  ├── Implement Lucide React icon wrappers and Motion spring tokens
  └── Verify contrast ratios and token fidelity

[ Phase 3: Section Assembly & Structural Layout ]
  ├── Implement Header with sticky blur & live status beacon
  ├── Implement Hero with asymmetric broadsheet typography & spec card
  ├── Implement Telemetry Strip with engineering benchmarks
  ├── Implement Core Capabilities Matrix (4 pillars with tech tags)
  ├── Implement Studio Philosophy (Atelier standard vs generic agency)
  ├── Implement Engineering Methodology (4-phase interactive pipeline)
  ├── Implement Architectural Stack Index with tab filtering
  ├── Implement Project Inquiry Terminal (interactive intake)
  └── Implement Colophon & Footer

[ Phase 4: Motion, Responsive Hardening & Polish ]
  ├── Orchestrate viewport reveal animations and spring physics
  ├── Implement prefers-reduced-motion fallbacks
  ├── Comprehensive responsive testing (375px mobile, 768px tablet, 1440px+ desktop)
  └── Interactive states, hover micro-interactions, and focus visible states

[ Phase 5: Verification & Quality Assurance ]
  ├── Next.js production build (`next build`) verification
  ├── Zero TypeScript errors, zero lint warnings
  └── Final delivery report
```

---

## 6. Strict Verification Gate

> **IMPORTANT:** In strict accordance with the project instructions, no production application code or scaffolding commands will be executed until the user explicitly reviews and approves the design direction, design system, website structure, and technical plan.
