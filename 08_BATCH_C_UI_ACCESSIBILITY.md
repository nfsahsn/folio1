# 08 Batch C - Responsive Design And Accessibility

Batch C improves responsive behavior and accessibility after content is stable. Poolside M1 owns all repository implementation. MiMo v2.5 and HY3 review only.

## Batch Gate

- Start only after Batch B content is stable.
- Preserve the existing dark technical design, domain color system, project cards, capability matrix, and accessibility foundations.
- No complete redesign is approved.

## IMP-009 - Work And About Need Route-Level H1 Structure

- **Issue ID:** IMP-009
- **Priority:** P1
- **Batch:** C
- **Files likely affected:** `app/work/page.tsx`, `app/about/page.tsx`
- **Dependencies:** Existing section headings should remain intact.
- **Required change:** Add one visible page-level `<h1>` per route without changing existing section headings.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** `/work` and `/about` each have exactly one logical `<h1>`; heading order is accessible; layout remains visually aligned.
- **Required validation:** HY3 heading-order review; run accessibility check; run `npm run typecheck`.
- **Required screenshots:** `/work` and `/about` at 1440px, 768px, and 390px.
- **Rollback condition:** Roll back if duplicate `<h1>` elements appear, heading hierarchy worsens, or layout shifts awkwardly.

## IMP-010 - Project Filters And Thumbnails Break Small-Screen Scanning

- **Issue ID:** IMP-010
- **Priority:** P1
- **Batch:** C
- **Files likely affected:** `components/ProjectExplorer.tsx`
- **Dependencies:** Final project evidence/card content from Batch B.
- **Required change:** Make project filters horizontally scrollable on mobile/tablet and use stable aspect ratio for featured and standard thumbnails.
- **Implementation agent:** Poolside M1
- **Review agent:** MiMo v2.5
- **Acceptance criteria:** Filters fit in one row or scroll cleanly; thumbnails stay proportional at 390px, 768px, and 1440px; no content overlap.
- **Required validation:** MiMo screenshot comparison; HY3 checks keyboard/focus behavior for filters; run `npm run typecheck`.
- **Required screenshots:** Project Explorer at 1440px, 768px, and 390px, including active filter state.
- **Rollback condition:** Roll back if filters become inaccessible, horizontal scrolling traps keyboard users, or card layout regresses.

## IMP-011 - Hero Visual Disappears Below Large Desktop

- **Issue ID:** IMP-011
- **Priority:** P1
- **Batch:** C
- **Files likely affected:** `components/Hero.tsx`
- **Dependencies:** Final hero copy from Batch B.
- **Required change:** Show existing visual at tablet sizes; on mobile use compact static visual or reduce empty vertical space. Do not add a new animation dependency.
- **Implementation agent:** Poolside M1
- **Review agent:** MiMo v2.5
- **Acceptance criteria:** Hero has visual interest at 768px; mobile hero is compact, readable, and not visually empty; no text overlap.
- **Required validation:** MiMo screenshot comparison; HY3 reduced-motion/accessibility review; run `npm run typecheck`.
- **Required screenshots:** Hero at 1440px, 1024px, 768px, and 390px.
- **Rollback condition:** Roll back if hero becomes too tall on mobile, visual content overlaps text, or performance/accessibility degrades.

## IMP-012 - Tablet Skill Discovery And Touch Targets Need Improvement

- **Issue ID:** IMP-012
- **Priority:** P1
- **Batch:** C
- **Files likely affected:** `components/CapabilityMatrix.tsx`, `components/Navigation.tsx`
- **Dependencies:** Capability content must remain evidence-linked.
- **Required change:** Show skills by default at tablet width and verify 44px touch targets for navigation and capability controls.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** Tablet skills are visible without taps; nav and capability controls meet 44px minimum target size; keyboard navigation remains intact.
- **Required validation:** HY3 accessibility review; MiMo tablet screenshot comparison; run `npm run typecheck`.
- **Required screenshots:** Capability Matrix and Navigation at 1440px, 768px, and 390px; mobile menu open at 390px.
- **Rollback condition:** Roll back if mobile accordion behavior breaks, controls shrink below 44px, or skill links stop working.

## IMP-013 - Contact CTA Is Cramped On Smaller Screens

- **Issue ID:** IMP-013
- **Priority:** P1
- **Batch:** C
- **Files likely affected:** `components/ContactCTA.tsx`, `app/contact/page.tsx` if needed
- **Dependencies:** Batch A contact functionality must remain stable.
- **Required change:** Stack stats and contact links responsively while preserving CTA content and contact paths.
- **Implementation agent:** Poolside M1
- **Review agent:** MiMo v2.5
- **Acceptance criteria:** Contact CTA is readable at 390px and 768px with no overflow, cramped text, or broken links.
- **Required validation:** MiMo screenshot comparison; HY3 link/focus review; run `npm run typecheck`.
- **Required screenshots:** Contact CTA and contact page at 1440px, 768px, and 390px.
- **Rollback condition:** Roll back if contact links become harder to use or if Batch A contact states regress.

## IMP-014 - Engineering Domains Is Long On Mobile

- **Issue ID:** IMP-014
- **Priority:** P1
- **Batch:** C
- **Files likely affected:** `components/EngineeringDomains.tsx`
- **Dependencies:** Existing domain labels, metrics, and icons must remain visible.
- **Required change:** Reduce mobile padding/card density; do not collapse unless the collapsed UI is accessible and clearly scannable.
- **Implementation agent:** Poolside M1
- **Review agent:** MiMo v2.5
- **Acceptance criteria:** Mobile section is shorter and easier to scan; domain labels, descriptions, and metrics remain readable.
- **Required validation:** MiMo mobile screenshot comparison; HY3 touch/focus review if interactive elements are added; run `npm run typecheck`.
- **Required screenshots:** Engineering Domains at 1440px, 768px, and 390px.
- **Rollback condition:** Roll back if domain content is hidden too aggressively, becomes inaccessible, or loses recruiter clarity.

## Batch C Review Flow

1. Poolside M1 implements responsive and accessibility changes.
2. MiMo v2.5 compares screenshots across required breakpoints.
3. HY3 verifies accessibility, heading structure, focus behavior, and target sizes.
4. Orchestration confirms no content claims are changed outside Batch C requirements.
