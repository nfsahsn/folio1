# Engineering Portfolio Visual & UX Audit Report

**Date:** 2026-07-15
**Auditor:** opencode (mimo-v2-5-free)
**Target Viewports:** Desktop (1440px), Tablet (768px), Mobile (390px)

---

## 1. Overall Design Assessment

The portfolio presents a **well-structured, dark-themed engineering portfolio** with a consistent visual identity. The design uses a near-black background (#0A0A0B) with a green accent (#76B900) and domain-specific colors (cyan for FPGA, orange for Embedded, purple for Edge AI, green for Robotics, amber for Research). The visual system is cohesive and professional, with appropriate use of design tokens, typography hierarchy, and spacing.

**Rating:** Strong professional portfolio with minor refinements needed.

---

## 2. Strongest Visual Section

**Engineering Domains section** — The 5-card grid with left-border accents, domain icons, and metric tags creates excellent visual hierarchy. Each domain is instantly distinguishable through color coding, and the card layout balances information density with readability.

---

## 3. Weakest Visual Section

**Contact CTA section** — The stats box ("3 Open Repos", "1kHz+ Control Loops", "100MHz Timing Closure") appears visually heavy and disconnected from the surrounding content. The three-column contact links at the bottom feel cramped and could benefit from more breathing room.

---

## 4. Desktop-Specific Issues

| Issue ID | Priority | Section | Observed Problem | Why It Matters | Recommended Correction | Acceptance Criteria |
|----------|----------|---------|------------------|----------------|------------------------|---------------------|
| VISUAL-01 | P2 | Hero | SVG illustration uses `hidden lg:block` — completely invisible below 1024px | Desktop users with 1024-1279px screens lose the visual element | Consider `md:block` or create a simpler mobile-friendly illustration | SVG visible at 768px+ |
| VISUAL-02 | P2 | Hero | Stats grid (5/15/3+) uses `max-w-xl` without responsive adjustment | May feel too wide or too narrow at different desktop widths | Add responsive max-width or adjust column gaps | Stats grid looks balanced at 1024-1440px |
| VISUAL-03 | P1 | Project Explorer | Featured project card uses `md:flex-row` but thumbnail has fixed `h-40` | Thumbnail aspect ratio inconsistent between featured and non-featured cards | Use `aspect-video` or responsive height for featured thumbnails | Featured thumbnails maintain consistent aspect ratio |
| VISUAL-04 | P2 | Capability Matrix | Skills use `hidden lg:block` for desktop view | No issue on desktop, but important for tablet fallback | Verify tablet accordion behavior is acceptable | Tablet shows expandable accordions |
| VISUAL-05 | P1 | Navigation | Mobile hamburger button is `w-12 h-12` but desktop nav links have no explicit height | Desktop nav items may have inconsistent click targets | Ensure all interactive elements meet 44px minimum | All nav items have consistent height |

---

## 5. Tablet-Specific Issues (768px - 1023px)

Based on code analysis:

| Issue ID | Priority | Section | Observed Problem | Why It Matters | Recommended Correction | Acceptance Criteria |
|----------|----------|---------|------------------|----------------|------------------------|---------------------|
| VISUAL-06 | P1 | Hero | SVG illustration hidden (`hidden lg:block`) — hero becomes text-only | Tablet users lose visual interest; hero feels incomplete | Show a simplified illustration or adjust to `md:block` | Hero has visual element at 768px+ |
| VISUAL-07 | P1 | Engineering Domains | Grid changes from 12-col (lg) to 2-col (md) — cards 3-5 become full-width | Cards lose the compact 4-col layout; section feels longer | Consider 3-col layout at md breakpoint | 3 cards per row at 768-1023px |
| VISUAL-08 | P2 | Project Explorer | Project filter tabs wrap to multiple lines on tablet | Filter bar becomes tall and messy | Use horizontal scroll or dropdown on tablet | Filters fit in 1-2 rows max |
| VISUAL-09 | P1 | Capability Matrix | Skills hidden behind accordions — requires extra taps | Tablet users must tap to see each skill set | Show skills by default on tablet, collapse on mobile | Skills visible without interaction at 768px+ |
| VISUAL-10 | P2 | Contact CTA | Stats box and contact links may overflow or wrap awkwardly | Content appears cramped | Adjust grid columns for tablet | Contact section fits cleanly at 768px |

---

## 6. Mobile-Specific Issues (390px)

Based on code analysis:

| Issue ID | Priority | Section | Observed Problem | Why It Matters | Recommended Correction | Acceptance Criteria |
|----------|----------|---------|------------------|----------------|------------------------|---------------------|
| VISUAL-11 | P1 | Hero | No visual illustration; only text and stats | Hero feels empty and less engaging | Add a simple animated element or reduce vertical space | Hero has visual interest on mobile |
| VISUAL-12 | P1 | Hero | CTA buttons stack vertically (`flex-col sm:flex-row`) | Good stacking, but buttons may feel too wide | Ensure buttons have max-width or appropriate padding | Buttons look proportional on mobile |
| VISUAL-13 | P2 | Navigation | Mobile menu items have `h-12` height — adequate | Good touch target size | No change needed | Menu items are 48px+ tall |
| VISUAL-14 | P1 | Project Explorer | Filter tabs wrap to multiple rows on mobile | Filter section becomes very tall | Use horizontal scroll with hidden overflow | Filters fit in 1-2 rows on mobile |
| VISUAL-15 | P1 | Engineering Domains | Single column layout — section becomes very long | Users must scroll extensively | Consider collapsible cards or reduced padding | Section length is manageable |
| VISUAL-16 | P2 | Capability Matrix | Accordion approach is good for mobile | Requires taps to see skills | Verify tap targets are 44px+ | All accordion buttons are 44px+ |
| VISUAL-17 | P1 | Contact CTA | Stats box and 3-column contact links may not fit | Content overflow or cramped layout | Stack stats vertically, stack contact links | Contact section is readable |
| VISUAL-18 | P2 | Footer | Footer links stack vertically — good | Adequate spacing | No change needed | Footer is readable on mobile |

---

## 7. Detailed Issue List

### VISUAL-01
- **Priority:** P2
- **Viewport:** Desktop/Tablet
- **Page:** Homepage
- **Section:** Hero
- **Observed problem:** SVG illustration uses `hidden lg:block`, making it invisible below 1024px
- **Why it matters:** Tablet users see a text-only hero with no visual interest
- **Recommended correction:** Change to `hidden md:block` or create a simpler mobile-friendly illustration
- **Acceptance criteria:** SVG illustration visible at 768px and above

### VISUAL-02
- **Priority:** P2
- **Viewport:** Desktop
- **Page:** Homepage
- **Section:** Hero
- **Observed problem:** Stats grid uses fixed `max-w-xl` without responsive adjustments
- **Why it matters:** May feel too wide on smaller desktop screens or too narrow on ultrawide
- **Recommended correction:** Add responsive max-width or adjust column gaps based on viewport
- **Acceptance criteria:** Stats grid looks balanced across 1024-1440px range

### VISUAL-03
- **Priority:** P1
- **Viewport:** All
- **Page:** Homepage
- **Section:** Project Explorer
- **Observed problem:** Featured project thumbnail uses fixed `h-40` while non-featured also uses `h-40`
- **Why it matters:** Featured card layout (row) with fixed-height thumbnail creates awkward aspect ratio
- **Recommended correction:** Use `aspect-video` for featured thumbnails or responsive height
- **Acceptance criteria:** Featured thumbnails maintain consistent aspect ratio with content

### VISUAL-04
- **Priority:** P2
- **Viewport:** Tablet
- **Page:** Homepage
- **Section:** Capability Matrix
- **Observed problem:** Skills use `hidden lg:block` for desktop, accordion for mobile
- **Why it matters:** Tablet users must tap to see skills, adding friction
- **Recommended correction:** Show skills by default on tablet (768px+), collapse only on mobile
- **Acceptance criteria:** Skills visible without interaction at 768px+

### VISUAL-05
- **Priority:** P1
- **Viewport:** Desktop
- **Page:** All
- **Section:** Navigation
- **Observed problem:** Mobile hamburger is 48x48px but desktop nav links have no explicit height
- **Why it matters:** Inconsistent interactive element sizes across viewports
- **Recommended correction:** Ensure all nav items have consistent minimum height (44px)
- **Acceptance criteria:** All navigation items meet touch-target requirements

### VISUAL-06
- **Priority:** P1
- **Viewport:** Tablet
- **Page:** Homepage
- **Section:** Hero
- **Observed problem:** SVG illustration completely hidden below 1024px
- **Why it matters:** Tablet hero feels incomplete and less engaging
- **Recommended correction:** Show illustration at 768px+ or add simpler visual element
- **Acceptance criteria:** Hero has visual component on tablet

### VISUAL-07
- **Priority:** P1
- **Viewport:** Tablet
- **Page:** Homepage
- **Section:** Engineering Domains
- **Observed problem:** Grid changes from 12-col to 2-col, making cards 3-5 full-width
- **Why it matters:** Section becomes much longer on tablet
- **Recommended correction:** Consider 3-col layout at md breakpoint for better density
- **Acceptance criteria:** 3 cards per row at 768-1023px

### VISUAL-08
- **Priority:** P2
- **Viewport:** Tablet
- **Page:** Homepage
- **Section:** Project Explorer
- **Observed problem:** Filter tabs wrap to multiple lines
- **Why it matters:** Filter section becomes tall and visually heavy
- **Recommended correction:** Use horizontal scroll or dropdown for filters on tablet
- **Acceptance criteria:** Filters fit in 1-2 rows maximum

### VISUAL-09
- **Priority:** P1
- **Viewport:** Tablet
- **Page:** Homepage
- **Section:** Capability Matrix
- **Observed problem:** Skills hidden behind accordions requiring extra taps
- **Why it matters:** Adds friction to skill discovery on tablet
- **Recommended correction:** Show skills by default on tablet, collapse on mobile only
- **Acceptance criteria:** Skills visible without interaction at 768px+

### VISUAL-10
- **Priority:** P2
- **Viewport:** Tablet
- **Page:** Homepage
- **Section:** Contact CTA
- **Observed problem:** Stats box and contact links may overflow or wrap awkwardly
- **Why it matters:** Contact section appears cramped
- **Recommended correction:** Adjust grid columns for tablet layout
- **Acceptance criteria:** Contact section fits cleanly at 768px

### VISUAL-11
- **Priority:** P1
- **Viewport:** Mobile
- **Page:** Homepage
- **Section:** Hero
- **Observed problem:** No visual illustration on mobile
- **Why it matters:** Hero feels empty and less engaging
- **Recommended correction:** Add simple animated element or reduce vertical space
- **Acceptance criteria:** Hero has visual interest on mobile

### VISUAL-12
- **Priority:** P1
- **Viewport:** Mobile
- **Page:** Homepage
- **Section:** Hero
- **Observed problem:** CTA buttons stack vertically with full width
- **Why it matters:** Buttons may feel too wide on mobile
- **Recommended correction:** Add max-width or adjust padding for mobile buttons
- **Acceptance criteria:** Buttons look proportional on 390px screen

### VISUAL-13
- **Priority:** P2
- **Viewport:** Mobile
- **Page:** All
- **Section:** Navigation
- **Observed problem:** Mobile menu items have adequate h-12 height
- **Why it matters:** Good touch target size
- **Recommended correction:** No change needed
- **Acceptance criteria:** Menu items are 48px+ tall

### VISUAL-14
- **Priority:** P1
- **Viewport:** Mobile
- **Page:** Homepage
- **Section:** Project Explorer
- **Observed problem:** Filter tabs wrap to multiple rows on mobile
- **Why it matters:** Filter section becomes very tall
- **Recommended correction:** Use horizontal scroll with hidden overflow
- **Acceptance criteria:** Filters fit in 1-2 rows on mobile

### VISUAL-15
- **Priority:** P1
- **Viewport:** Mobile
- **Page:** Homepage
- **Section:** Engineering Domains
- **Observed problem:** Single column layout makes section very long
- **Why it matters:** Users must scroll extensively
- **Recommended correction:** Consider collapsible cards or reduced padding
- **Acceptance criteria:** Section length is manageable on mobile

### VISUAL-16
- **Priority:** P2
- **Viewport:** Mobile
- **Page:** Homepage
- **Section:** Capability Matrix
- **Observed problem:** Accordion approach requires taps to see skills
- **Why it matters:** Adds friction but is appropriate for mobile
- **Recommended correction:** Verify tap targets are 44px+
- **Acceptance criteria:** All accordion buttons meet touch-target requirements

### VISUAL-17
- **Priority:** P1
- **Viewport:** Mobile
- **Page:** Homepage
- **Section:** Contact CTA
- **Observed problem:** Stats box and 3-column contact links may not fit
- **Why it matters:** Content overflow or cramped layout
- **Recommended correction:** Stack stats vertically, stack contact links
- **Acceptance criteria:** Contact section is readable on mobile

### VISUAL-18
- **Priority:** P2
- **Viewport:** Mobile
- **Page:** All
- **Section:** Footer
- **Observed problem:** Footer links stack vertically with adequate spacing
- **Why it matters:** Good responsive behavior
- **Recommended correction:** No change needed
- **Acceptance criteria:** Footer is readable on mobile

---

## 8. Three Highest-Impact Visual Corrections

1. **VISUAL-06 (P1) — Hero SVG on tablet:** Change `hidden lg:block` to `hidden md:block` so tablet users see the illustration. This immediately improves first impression and visual interest on 768-1023px screens.

2. **VISUAL-03 (P1) — Project thumbnail aspect ratio:** Use `aspect-video` or responsive height for featured project thumbnails to maintain consistent card proportions across all project cards.

3. **VISUAL-14 (P1) — Mobile filter tabs:** Implement horizontal scroll with hidden overflow for project filter tabs on mobile to prevent the filter section from becoming excessively tall.

---

## 9. Portfolio Appearance Assessment

**Verdict: Custom, not generic**

The portfolio has a **distinctive custom appearance** due to:
- Domain-specific color coding (5 unique accent colors)
- Custom SVG icons for each engineering domain
- Evidence-based capability matrix (not skill bars or percentages)
- Research-focused sections (Alpha Science Lab, Research Direction)
- Professional engineering terminology throughout

**Not generic** because:
- No template-like section structure
- Domain-specific metrics (100MHz timing closure, 1kHz control loops)
- Custom filter system with domain tags
- Research notes with academic structure

**Minor inconsistency:** The Capability Matrix uses different visual patterns on desktop (horizontal bars) vs mobile (accordions), which is appropriate but should be verified for visual coherence.

---

## 10. Visual Elements That Should Be Preserved

1. **Domain color system** — The 5-color accent system (cyan/orange/purple/green/amber) is excellent for quick domain recognition
2. **Left-border card accents** — Engineering Domains and Research cards use left-border accents effectively
3. **Metric tags** — Domain-specific metrics (100MHz, 1kHz, <150ms) are compelling and unique
4. **Evidence-based capability matrix** — Links to actual projects rather than self-rated scores
5. **Dark theme with green accent** — Professional and appropriate for engineering
6. **Consistent card styling** — All cards use the same border-radius, padding, and hover effects
7. **Typography hierarchy** — Clear distinction between display, heading, body, and caption text
8. **Research section structure** — Active/Completed investigations with status badges

---

## Summary

| Metric | Count |
|--------|-------|
| Total Issues | 18 |
| P1 (High Priority) | 8 |
| P2 (Medium Priority) | 10 |
| Desktop Issues | 5 |
| Tablet Issues | 5 |
| Mobile Issues | 8 |

**Overall Assessment:** The portfolio is fundamentally strong and custom-built. Most issues are responsive refinements rather than structural problems. The highest-impact fixes involve tablet hero visibility, project thumbnail consistency, and mobile filter tab overflow.
