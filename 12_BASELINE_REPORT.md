# 12 Baseline Report

**Date:** 2026-07-15
**Repository:** folio1
**Branch:** main
**Commit:** 8896b3f6 (feat: add Hero component and initialize project dependencies)

---

## Framework & Package Manager

| Property | Value |
|----------|-------|
| Framework | Next.js 16.2.9 |
| React | 19.2.4 |
| TypeScript | ^5 |
| Package Manager | npm 10.8.2 |
| Node.js | v20.20.2 (meets >=20.9.0 requirement) |
| Styling | Tailwind CSS ^4 |
| Motion Library | Framer Motion ^12.40.0 |

---

## Build Results

### Type Check
```
npm run typecheck
> tsc --noEmit
(no errors)
```
**Status:** PASSED

### Production Build
```
npm run build
> next build
✓ Compiled successfully
✓ Generating static pages (12/12)
```
**Status:** PASSED

**Routes Generated:**
- `/` (Static)
- `/_not-found` (Static)
- `/about` (Static)
- `/api/contact` (Dynamic)
- `/contact` (Static)
- `/lab` (Static)
- `/og` (Dynamic)
- `/og/[slug]` (Dynamic)
- `/og/research/[slug]` (Dynamic)
- `/research` (Static)
- `/research/[slug]` (Dynamic)
- `/robots.txt` (Static)
- `/sitemap.xml` (Static)
- `/work` (Static)
- `/work/[slug]` (Dynamic)

### Lint
```
npm run lint
> next lint && markdownlint-cli2 '**/*.md'
Invalid project directory provided, no such directory: /home/nafiz/Desktop/folio1/lint
```
**Status:** FAILED — ESLint configuration error (missing lint directory)

---

## Routes

| Route | Type | File |
|-------|------|------|
| `/` | Static | `app/page.tsx` |
| `/work` | Static | `app/work/page.tsx` |
| `/work/[slug]` | Dynamic | `app/work/[slug]/page.tsx` |
| `/research` | Static | `app/research/page.tsx` |
| `/research/[slug]` | Dynamic | `app/research/[slug]/page.tsx` |
| `/lab` | Static | `app/lab/page.tsx` |
| `/about` | Static | `app/about/page.tsx` |
| `/contact` | Static | `app/contact/page.tsx` |
| `/api/contact` | Dynamic (edge) | `app/api/contact/route.ts` |
| `/robots.txt` | Static | auto-generated |
| `/sitemap.xml` | Static | auto-generated |

---

## Navigation

**Desktop Navigation (md+):** Visible nav links: Home, Work, Research, Lab, About, Contact
**Mobile Navigation (md-):** Hamburger menu with slide-in panel from right

**Navigation Features:**
- Skip link for accessibility (`components/Navigation.tsx:150`)
- Active section indicator with animation (`components/Navigation.tsx:180-186`)
- Scroll-hide behavior (hides on scroll down, shows on scroll up)
- Keyboard trap for mobile menu (Escape to close, Tab cycle)
- `aria-label="Main navigation"` on nav element
- `aria-expanded` and `aria-controls` on hamburger button

---

## Links (CV, GitHub, Demo)

### CV / Resume Link
- **Path:** `/resume.pdf`
- **File:** `public/resume.pdf`
- **Size:** 248 bytes
- **Status:** BROKEN — File is a stub/placeholder, not a usable CV
- **Preload:** Configured in `app/layout.tsx:63`

### GitHub Links
- `https://github.com/nfsahsn` (Footer)
- `https://github.com/nfsahsn/fpga-risc-v-pipeline` (Project artifact)
- `https://github.com/nfsahsn/esp32-robotic-arm-controller` (Project artifact)
- `https://github.com/nfsahsn/edge-ai-object-detection` (Project artifact)
- **Status:** Unverified — Requires live link checking

### Demo Links
- No explicit demo URLs found in project artifacts
- Research OG images use dynamic route `/og/research/[slug]`

---

## Contact Method

**Primary Contact:** `hello@alphascience.lab` (form + email)
**Secondary:** GitHub, LinkedIn
**Contact Form:** 
- Client-side validation via Zod schema
- API route at `/api/contact` using Resend
- Toast feedback (success/error states)
- No honeypot field detected

---

## Mobile Navigation Analysis

**Hamburger Button:**
- Size: `w-12 h-12` (48x48px, meets minimum touch target)
- Animated 3-bar hamburger to X transformation
- `aria-label`, `aria-expanded`, `aria-controls` properly set

**Mobile Menu:**
- Slides in from right (`x: 100%` to `x: 0`)
- Full-height overlay with padding-top for nav offset
- Focus trap on Tab key
- Escape key closes menu
- Body scroll locked when open

**Mobile Menu Items:**
- Height: `h-12` (48px, adequate touch target)

---

## Accessibility Problems

### Identified Issues

| Location | Issue | Severity |
|----------|-------|----------|
| Navigation | Desktop nav links lack explicit minimum height/ARIA for touch targets | P2 |
| Capability Matrix | Skills hidden behind accordion on tablet (requires taps) | P1 |
| Hero | Stats grid values (5, 15, 3+) lack context/justification | P2 |
| ContactCTA | Stats box ("3 Open Repos", "1kHz+", "100MHz") not linked to evidence | P2 |

### Positive Patterns Found
- Skip-to-content link present
- `main-content` ID on main elements
- `aria-live="polite"` for filter announcements
- `aria-hidden="true"` on decorative elements
- `role="contentinfo"` on footer
- `aria-label` on navigation and footer link groups

---

## Image Sizes

| Image | Size | Dimensions | Notes |
|-------|------|------------|-------|
| `riscv-pipeline.png` | 724KB | Unknown | Project thumbnail/cover |
| `esp32-arm.png` | 736KB | Unknown | Project thumbnail/cover |
| `riscv-pipeline.svg` | 2.7KB | Vector | Diagram |
| `esp32-arm.svg` | 2.7KB | Vector | Diagram |
| `resume.pdf` | 248 bytes | Stub | Empty placeholder |

**Largest Assets:**
- `public/images/projects/riscv-pipeline.png` — ~724KB
- `public/images/projects/esp32-arm.png` — ~736KB

---

## Dependencies

### Production Dependencies
- `@hookform/resolvers` ^5.4.0
- `@tailwindcss/oxide-linux-x64-gnu` ^4.3.0
- `@vercel/og` ^0.11.1
- `framer-motion` ^12.40.0
- `next` 16.2.9
- `react` 19.2.4
- `react-dom` 19.2.4
- `react-hook-form` ^7.78.0
- `resend` ^6.12.4
- `zod` ^4.4.3

### Development Dependencies
- `@tailwindcss/postcss` ^4
- `@types/node` ^20
- `@types/react` ^19
- `@types/react-dom` ^19
- `markdownlint-cli` ^0.31.1
- `markdownlint-cli2` ^0.22.1
- `tailwindcss` ^4
- `typescript` ^5

---

## Existing Broken Links

| Link Type | Status | Location |
|-----------|--------|----------|
| Resume PDF | BROKEN | `public/resume.pdf` (248 bytes stub) |
| GitHub repos | Unverified | Project artifacts in `data/projects.ts` |
| LinkedIn | Unverified | `https://linkedin.com/in/monjurul-bhuiyan` |
| Email | Valid format | `hello@alphascience.lab` |

---

## Existing Mobile Problems

From VISUAL-AUDIT-REPORT.md:

| Issue | Priority | Section |
|-------|----------|---------|
| VISUAL-06 | P1 | Hero SVG hidden below 1024px |
| VISUAL-07 | P1 | Engineering Domains: 2-col grid on tablet makes section longer |
| VISUAL-08 | P2 | Project filter tabs wrap on tablet |
| VISUAL-09 | P1 | Capability Matrix requires taps on tablet |
| VISUAL-11 | P1 | Hero: No visual illustration on mobile |
| VISUAL-14 | P1 | Project filter tabs wrap on mobile |
| VISUAL-15 | P1 | Engineering Domains single column on mobile |
| VISUAL-17 | P1 | Contact CTA: Stats box and links may not fit |

---

## Existing Accessibility Problems

| Issue | Priority | Section |
|-------|----------|---------|
| NAV-01 | P2 | Navigation: Desktop nav links inconsistent heights (vs 48px mobile) |
| ACCESS-01 | P1 | Capability Matrix: Skills hidden behind accordions on tablet |
| HERO-01 | P2 | Hero stats lack context/justification |

---

## Baseline Screenshots Required

Per 11_EXECUTION_MAP.md Section 91-99:

### Required After Every Batch
- Home at 1440px, 768px, and 390px
- Work listing at 1440px, 768px, and 390px
- One flagship case study at 1440px and 390px
- Contact page or Contact CTA at 1440px and 390px
- Mobile menu open at 390px

### Required After Batch D
- Rendered `<head>` metadata evidence
- Social preview evidence for: home, work/project, research, about/lab/contact

---

## Summary

| Check | Result |
|-------|--------|
| Type Check | ✅ PASSED |
| Build | ✅ PASSED |
| Lint | ❌ FAILED (config error) |
| Tests | N/A (no test framework configured) |
| Node Version | ✅ v20.20.2 (>=20.9.0) |
| Resume PDF | ❌ BROKEN (stub file) |
| Mobile Responsiveness | ⚠️ P1 issues identified |
| Accessibility | ⚠️ P1 issues identified |