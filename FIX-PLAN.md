# Portfolio Remediation Plan

Based on UI/UX Audit Gap Analysis — addresses every "Missing" and "Partially Implemented" finding.

---

## Phase 1 — Quick Wins (Priority: HIGH, Effort: ~2h)

### 1.1 Scroll Progress Bar Enhancement

**File:** `components/ScrollProgress.tsx`

- Change the solid `bg-accent-primary` bar to a gradient
- Add subtle glow effect via `box-shadow`

```diff
- className="h-full bg-accent-primary transition-all duration-75 ease-out"
+ className="h-full transition-all duration-75 ease-out"
  style={{
    width: `${scrollProgress}%`,
+   background: "linear-gradient(90deg, var(--accent-primary), var(--accent-fpga))",
+   boxShadow: "0 0 8px var(--accent-primary), 0 0 16px rgba(118, 185, 0, 0.3)",
  }}
```

---

### 1.2 Remove Skills Ecosystem or Add Content

**File:** `app/about/page.tsx` | `components/SkillsEcosystem.tsx`

SkillsEcosystem is decorative (`aria-hidden="true"`), adds DOM weight without content value. Two options:

**Option A — Remove (fastest):** Delete `SkillsEcosystem.tsx` and strip imports from About page.

**Option B — Replace with "How I Work":** Delete SkillsEcosystem import and add a new visual process section with 3-4 steps in a horizontal flow:

```tsx
// Inside app/about/page.tsx, replace <SkillsEcosystem /> with:
<section className="py-16 px-6 bg-bg-primary">
  <div className="max-w-[1200px] mx-auto">
    <h2 className="text-heading-lg font-semibold mb-8">How I Engineer</h2>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {steps.map((s, i) => (
        <div key={s.title} className="p-6 bg-bg-secondary border border-border-subtle rounded-xl">
          <span className="text-display-sm font-bold text-accent-primary font-mono">0{i + 1}</span>
          <h3 className="text-heading-sm font-semibold mt-2 mb-2">{s.title}</h3>
          <p className="text-body-sm text-text-secondary">{s.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

Data:
```ts
const steps = [
  { title: "Spec & Research", desc: "Define requirements, explore trade-offs, survey existing solutions." },
  { title: "Architecture & Design", desc: "Design system architecture, select components, plan interfaces." },
  { title: "Implement & Test", desc: "Write RTL/firmware, simulate, iterate on hardware-in-loop." },
  { title: "Validate & Document", desc: "Benchmark against constraints, document findings, open-source deliverables." },
];
```

---

### 1.3 Add Section Padding Rhythm

**Files:** Every section component in `components/` (Hero, EngineeringDomains, ProjectExplorer, CapabilityMatrix, ResearchSection, AlphaLabSection, ContactCTA)

Currently all use `py-24`. Alternate to create visual pacing:

- Hero: `pt-32 pb-20`
- EngineeringDomains: `py-24`
- ProjectExplorer: `py-28`
- CapabilityMatrix: `py-24`
- ResearchSection: `py-28`
- AlphaLabSection: `py-24`
- ContactCTA: `py-28`

This adds subtle rhythm without changing layout.

---

### 1.4 Clarify "Alpha Science Lab" Email Context

**File:** `components/ContactCTA.tsx`

Add a clarifying line next to the email link:
```diff
- <span className="text-body-sm">hello@alphascience.lab</span>
+ <span className="text-body-sm">hello@alphascience.lab</span>
+ <span className="text-caption text-text-tertiary block">
+   Personal research lab alias
+ </span>
```

---

## Phase 2 — Core Improvements (Priority: HIGH, Effort: ~3-4h)

### 2.1 Capability Matrix: Consolidate to 3 Layers

**File:** `components/CapabilityMatrix.tsx`

Merge 5 layers into 3 by combining Architecture into Digital Logic and Research & Validation into Intelligent Edge:

```diff
- layers: 5 (Digital Logic, Embedded Control, Intelligent Edge, Architecture, Research & Validation)
+ layers: 3 (Digital Logic & Architecture, Embedded Control & Robotics, Intelligent Edge & Research)
```

Restructure data:
```ts
const layers: Layer[] = [
  {
    name: "Digital Logic & Architecture",
    description: "FPGA architecture, RTL design, processor design, timing-aware implementation, and hardware verification.",
    accent: "var(--accent-fpga)",
    accentMuted: "rgba(0, 180, 216, 0.15)",
    skills: [
      { name: "Verilog / SystemVerilog", ... },
      { name: "FPGA Architecture (Xilinx/Intel)", ... },
      { name: "Timing Analysis & Closure", ... },
      { name: "RISC-V ISA & Extensions", ... },
      { name: "Pipeline Design (5-stage+)", ... },
    ],
  },
  {
    name: "Embedded Control & Robotics",
    description: "Firmware development, RTOS, real-time control, inverse kinematics, and servo systems.",
    accent: "var(--accent-embedded)",
    accentMuted: "rgba(255, 107, 53, 0.15)",
    skills: [
      { name: "ESP-IDF / FreeRTOS", ... },
      { name: "C / C++ (Embedded)", ... },
      { name: "Peripheral Interfaces (UART/SPI/I2C)", ... },
      { name: "Inverse Kinematics", ... },
      { name: "Real-time Control (1kHz+)", ... },
    ],
  },
  {
    name: "Intelligent Edge & Research",
    description: "Edge AI deployment, model quantization, open hardware toolchains, and technical documentation.",
    accent: "var(--accent-ai)",
    accentMuted: "rgba(123, 97, 255, 0.15)",
    skills: [
      { name: "TensorFlow Lite / TF Micro", ... },
      { name: "Model Quantization (INT8/FP16)", ... },
      { name: "TinyML Inference", ... },
      { name: "Open Hardware Toolchains", ... },
      { name: "Technical Writing & Documentation", ... },
    ],
  },
];
```

Also update grid from `lg:grid-cols-5` to `lg:grid-cols-3`.

---

### 2.2 Research Section: Distinct Card Design

**File:** `components/ResearchSection.tsx`

Add visual differentiation from project cards:

```diff
- className="group block p-6 bg-bg-secondary border border-border-subtle rounded-xl transition-all duration-300 hover:-translate-y-[2px] hover:border-border-default hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
+ className="group block p-6 bg-bg-primary border-l-4 rounded-r-xl transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
+ style={{ borderLeftColor: "var(--accent-research)" }}
```

This uses a left-accented notebook/paper metaphor instead of the uniform card style.

Show key finding preview instead of just question:
```diff
- <p className="text-body-sm text-text-secondary mb-4 line-clamp-2">{note.question}</p>
+ <p className="text-body-sm text-text-secondary mb-2">{note.question}</p>
+ {note.implications && (
+   <p className="text-body-sm text-text-primary line-clamp-2 mt-2 font-medium">
+     {note.implications}
+   </p>
+ )}
```

---

### 2.3 Work Detail: Active TOC Highlighting

**File:** `app/work/[slug]/page.tsx`

Add `"use client"` at top, import intersection observer, and track active section:

```tsx
"use client";
import { useEffect, useState } from "react";
```

Add state and observer in the component:
```tsx
const [activeSection, setActiveSection] = useState("");
const sectionIds = tocItems.map((item) => item.id);

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    },
    { rootMargin: "-100px 0px -60% 0px" }
  );
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
  return () => observer.disconnect();
}, []);
```

Apply active styling to TOC links:
```diff
- className="block text-body-sm text-text-secondary hover:text-accent-primary transition-colors py-1 hover:translate-x-1 duration-200"
+ className={`block text-body-sm py-1 transition-all duration-200 ${
+   activeSection === item.id
+     ? "text-accent-primary translate-x-1 font-medium"
+     : "text-text-secondary hover:text-accent-primary hover:translate-x-1"
+ }`}
```

Also add a left border indicator:
```tsx
{activeSection === item.id && (
  <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent-primary" />
)}
```

---

## Phase 3 — Visual & Motion Polish (Priority: MEDIUM, Effort: ~3h)

### 3.1 Page Transitions

**File:** `app/layout.tsx`

Wrap children with `AnimatePresence` and use `usePathname` for route-aware transitions:

```tsx
"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <ScrollProgress />
        <ErrorBoundary>
          <AnimatePresence mode="wait">
            <motion.main
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.58, 1] }}
            >
              {children}
            </motion.main>
          </AnimatePresence>
        </ErrorBoundary>
        <ScrollToTop />
      </body>
    </html>
  );
}
```

Note: This requires removing the `<main>` tags from individual page components (e.g., `app/page.tsx`, `app/work/page.tsx`) to avoid nested `<main>` elements.

---

### 3.2 Improve Project Thumbnails (Replace SVG with Actual Hardware Photos)

**File:** `data/projects.ts` (thumbnail/coverImage paths)

Replace SVG diagram thumbnails with actual photos if available. If photos aren't available:

1. Create minimal gradient placeholders with text overlays in `/public/images/projects/`
2. Or add a subtle CSS pattern / gradient background as fallback:

In `components/ui/ProjectCard.tsx` or inline in `ProjectExplorer.tsx`, when `thumbnail` loads with no actual image data, render a fallback:

```tsx
{project.thumbnail ? (
  <img src={project.thumbnail} alt={...} onError={(e) => {
    (e.target as HTMLImageElement).style.display = "none";
    (e.target.nextElementSibling as HTMLElement).style.display = "flex";
  }} />
) : (
  <div className="w-full h-40 bg-gradient-to-br from-bg-tertiary to-bg-secondary flex items-center justify-center">
    <span className="text-body-sm text-text-tertiary">Hardware testing in progress</span>
  </div>
)}
```

---

### 3.3 Add Subtle Gradient Glow Behind Key Sections

**Files:** `app/globals.css`, section components

The audit recommended ambient aurora/gradient effects. Add to `--gradient-glow` var usage:
- Currently only Hero and ContactCTA use the gradient glow
- Add to EngineeringDomains, ProjectExplorer, AboutSection

```tsx
<div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
  <div className="w-full h-full" style={{ background: "var(--gradient-glow)" }} />
</div>
```

Apply as first child inside each section's container.

---

### 3.4 Capability Matrix Spring Animation on Accordion

**File:** `components/CapabilityMatrix.tsx`

Replace linear easeOut with spring for expand/collapse:

```diff
- transition={{ duration: 0.25, ease: [0, 0, 0.58, 1] }}
+ transition={{ type: "spring", stiffness: 300, damping: 25 }}
```

---

## Phase 4 — Content Enhancements (Priority: MEDIUM, Effort: ~2h)

### 4.1 Work Detail: Mobile Mini-TOC / Progress Indicator

**File:** `app/work/[slug]/page.tsx`

Add a thin sticky progress bar at top of content on mobile:

```tsx
{/* Mobile progress indicator */}
<div className="lg:hidden sticky top-16 z-10 bg-bg-primary/80 backdrop-blur-sm py-2 border-b border-border-subtle mb-4">
  <div className="flex gap-2 overflow-x-auto scrollbar-none">
    {tocItems.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        className={`whitespace-nowrap text-caption px-2 py-1 rounded-full transition-colors ${
          activeSection === item.id
            ? "bg-accent-primary/20 text-accent-primary"
            : "text-text-tertiary hover:text-text-secondary"
        }`}
      >
        {item.title}
      </a>
    ))}
  </div>
</div>
```

---

### 4.2 Replace Self-Authored Testimonial

**File:** `components/ContactCTA.tsx`

If no real testimonial exists, restructure as a pull quote from a real context, or remove entirely. Replace with a GitHub/social stats block (e.g., "Featured in GitHub trending" or open-source contribution highlights):

```tsx
<motion.div className="mb-12 max-w-2xl mx-auto" variants={item}>
  <div className="p-6 bg-bg-secondary border border-border-subtle rounded-xl">
    <div className="flex items-center justify-center gap-8">
      <div className="text-center">
        <span className="block text-display-sm font-bold text-text-primary">3</span>
        <span className="text-caption text-text-tertiary">Open Repos</span>
      </div>
      <div className="w-px h-12 bg-border-subtle" />
      <div className="text-center">
        <span className="block text-display-sm font-bold text-text-primary">1kHz+</span>
        <span className="text-caption text-text-tertiary">Control Loops</span>
      </div>
      <div className="w-px h-12 bg-border-subtle" />
      <div className="text-center">
        <span className="block text-display-sm font-bold text-text-primary">100MHz</span>
        <span className="text-caption text-text-tertiary">Timing Closure</span>
      </div>
    </div>
  </div>
</motion.div>
```

---

### 4.3 Alpha Lab Section: Add Substance

**File:** `data/lab.ts`, `components/AlphaLabSection.tsx`

Add date, status, and link fields to `LabInitiative`:

```diff
export interface LabInitiative {
  title: string;
  description: string;
  domain: string;
+ status: "active" | "exploring" | "paused";
+ lastUpdated: string;
+ repoUrl?: string;
}
```

Update data entries with realistic dates and repo URLs. Then render a status badge and date subline in the section:

```tsx
<div className="flex items-center gap-2 mb-1 mt-2">
  <span className="text-caption text-text-tertiary">
    Updated {initiative.lastUpdated}
  </span>
  {initiative.repoUrl && (
    <a href={initiative.repoUrl} target="_blank" rel="noopener noreferrer"
       className="text-caption text-accent-primary hover:underline">
      View Repo →
    </a>
  )}
</div>
```

---

## Phase 5 — Polish & Quality (Priority: LOW, Effort: ~1h)

### 5.1 Typography: Increase heading-sm to 22px

**File:** `app/globals.css`

```diff
- --font-size-heading-sm: 20px;
+ --font-size-heading-sm: 22px;
```

### 5.2 Contact Page: Add Background Visual

**File:** `app/contact/page.tsx`

Add dot-grid background pattern (matching ContactCTA style):

```tsx
<div
  className="absolute inset-0 opacity-20 pointer-events-none"
  style={{
    backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
    backgroundSize: "24px 24px",
  }}
  aria-hidden="true"
/>
```

Wrap the form area in `relative overflow-hidden`.

### 5.3 Contact Page: Replace "Direct Links" with Unique Content

**File:** `app/contact/page.tsx`

Replace the "Direct Links" block with "Response Time & Availability":

```tsx
<div>
  <h2 className="text-heading-sm font-semibold mb-4 uppercase">Response Time</h2>
  <p className="text-body-md text-text-secondary mb-4">
    I typically respond within 24 hours. For urgent matters, reach out via LinkedIn.
  </p>
  <div className="space-y-2">
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 bg-accent-primary rounded-full" />
      <span className="text-body-sm text-text-secondary">Weekdays: &lt;6h response</span>
    </div>
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 bg-status-warning rounded-full" />
      <span className="text-body-sm text-text-secondary">Weekends: next business day</span>
    </div>
  </div>
</div>
```

---

## Appendix: Implementation Order

| Step | Phase | Effort | Impact |
|------|-------|--------|--------|
| 1.4 Email clarification | Phase 1 | 5 min | Medium |
| 1.1 Progress bar glow | Phase 1 | 5 min | Low |
| 1.2 Remove Skills Ecosystem | Phase 1 | 10 min | Medium |
| 1.3 Section padding rhythm | Phase 1 | 15 min | Medium |
| 2.1 Capability Matrix 3 layers | Phase 2 | 45 min | High |
| 2.2 Research card redesign | Phase 2 | 30 min | High |
| 2.3 TOC active highlighting | Phase 2 | 30 min | High |
| 3.1 Page transitions | Phase 3 | 30 min | High |
| 3.2 Project thumbnail fallbacks | Phase 3 | 30 min | Medium |
| 3.3 Gradient glow on sections | Phase 3 | 20 min | Medium |
| 3.4 Accordion spring animation | Phase 3 | 5 min | Low |
| 4.1 Mobile TOC progress | Phase 4 | 30 min | Medium |
| 4.2 Replace testimonial | Phase 4 | 15 min | Medium |
| 4.3 Alpha Lab substance | Phase 4 | 30 min | Medium |
| 5.1 Typography tweak | Phase 5 | 5 min | Low |
| 5.2 Contact page visual | Phase 5 | 20 min | Low |
| 5.3 Replace Direct Links | Phase 5 | 15 min | Low |

**Total estimated effort:** ~5.5 hours (across all phases, can be parallelized).
