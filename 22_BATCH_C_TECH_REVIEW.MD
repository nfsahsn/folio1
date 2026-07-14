# 22 Batch C Technical Review (HY3)

**Reviewer:** HY3 (Tencent Hunyuan)
**Date:** 2026-07-15
**Scope:** Semantic HTML, Keyboard navigation, Focus order, ARIA correctness, Heading hierarchy, Form behaviour, Responsive code quality, Mobile navigation, CSS & component duplication, Build & tests.
**Verdict:** ⚠️ CONDITIONAL PASS — strong a11y/keyboard baseline, but real defects in semantic HTML (button>h3), heading hierarchy (About page missing h1), component duplication/dead code, and absence of any automated tests.

---

## 1. Semantic HTML

| Area | Status | Notes |
|------|--------|-------|
| Landmarks | ✅ | `<nav>`, `<main id="main-content">` (every page), `<footer role="contentinfo">` (`Footer.tsx:21`), `<section>`, modal `<header>`/`<footer>`. |
| List/structure | ✅ | Nav and footer use semantic `<ul>/<li>`; contact info uses `<ul>`. |
| **Invalid nesting** | ❌ | `ProjectExplorer.tsx:136-197` renders the project card as a `<button>` that **contains an `<h3>`** (and other block content). `<button>` content model is *phrasing content only*; `<h3>` is flow content → invalid HTML and confusing for assistive tech. |
| Mobile menu | ⚠️ | `#mobile-menu` (`Navigation.tsx:255`) is a plain `<div>`, not `<nav>`/`<dialog>`. |
| Modal | ✅ | `ProjectDetailModal.tsx:129-141` uses `role="dialog"` with correct header/footer. |

---

## 2. Keyboard Navigation

| Area | Status | Notes |
|------|--------|-------|
| Skip link | ✅ | `.skip-link` (`globals.css:190`) is off-screen until `:focus`, then visible. |
| Mobile menu | ✅ | Escape-to-close (`Navigation.tsx:94`) and Tab focus-trap (`Navigation.tsx:99-118`) implemented. |
| Modal | ✅ | Escape + Tab trap; focus moved into dialog on open (`requestAnimationFrame` focus at `ProjectDetailModal.tsx:95`) and restored to trigger on close (`:99`). |
| Form | ✅ | All fields keyboard reachable; submit disabled while loading. |
| **Focus moved on menu open** | ⚠️ | Mobile menu opens but does **not** move focus to its first item; user must Tab in. Trap works once inside. |
| **Hidden nav in tab order** | ⚠️ | Nav hides on scroll-down via `y: "-100%"` (`Navigation.tsx:158`) but its links remain in the tab order → keyboard users can focus invisible links. |

---

## 3. Focus Order

| Area | Status | Notes |
|------|--------|-------|
| General order | ✅ | Skip link → nav → main → footer; logical and predictable. |
| Hidden nav | ⚠️ | See §2 — off-screen (`translateY`) nav links are still focusable, breaking visual/focus order consistency. |
| Restore focus | ✅ | Modal and mobile-menu restore focus correctly. |

---

## 4. ARIA Correctness

| Area | Status | Notes |
|------|--------|-------|
| Landmark labels | ✅ | `aria-label="Main navigation"`, `"Footer navigation"`, `"Social links"`, `"Table of contents"`. |
| Form | ✅ | `aria-invalid`, `aria-describedby` wired to error `id`s, `role="alert"` status region (`app/contact/page.tsx:82-93`). |
| Modal | ✅ | `aria-modal="true"`, `aria-labelledby="modal-project-title"`. |
| Mobile toggle | ✅ | `aria-expanded` + `aria-controls="mobile-menu"`. |
| Honeypot | ✅ | Hidden via `display:none` + `tabIndex={-1}` → not announced. |
| **Mobile menu role** | ⚠️ | `#mobile-menu` is a modal overlay (body scroll locked) but has **no `role`/`aria-modal`** — not exposed as a dialog to AT. |
| **ScrollProgress** | ⚠️ | `role="progressbar"` with aria-value* on a purely decorative bar (`ScrollProgress.tsx:47-51`) — better as `aria-hidden` to avoid SR noise. |
| **Reused `contact-heading` id** | ⚠️ | `ContactCTA.tsx:46` (h2, `aria-labelledby="contact-heading"`) and `app/contact/page.tsx:71` (h1) share the same `id`. They live on different pages today, so no live collision, but reusing the id across components is fragile. |

---

## 5. Heading Hierarchy

| Page | h1 | Status |
|------|----|--------|
| Home | Hero `<h1>` (name) | ✅ |
| Work | From `ProjectExplorer` (h1 when `isWorkPage`) | ✅ |
| Research / Lab / Contact | present | ✅ |
| **About** | **none** | ❌ `app/about/page.tsx` renders no `<h1>`; the first heading is `<h2>About Me` (`AboutSection.tsx:16`). Missing top-level heading. |

Also note `ProjectExplorer` alternates `h1`/`h2` for the same "Flagship Engineering Systems" text via `isWorkPage` (`ProjectExplorer.tsx:64-77`) — correct, but the duplicate `id="projects-heading"` is on the two branches (only one renders per page, so no live duplicate).

---

## 6. Form Behaviour

| Area | Status | Notes |
|------|--------|-------|
| Client validation | ✅ | zod + react-hook-form; inline errors with `aria-describedby`. |
| Server validation | ✅ | `app/api/contact/route.ts` re-validates (defence in depth), rate-limits, honeypot, error handling. |
| Loading state | ✅ | Submit button `disabled` while loading; spinner shown. |
| Success/error feedback | ✅ | `role="alert"` announces status. |
| **Focus after submit** | ⚠️ | On success the form `reset()`s but focus is not moved to a sensible target (e.g., the heading) — minor a11y gap. |
| Schema mismatch | ⚠️ | Page schema allows `email` `min(1)`; API requires `.email()`. Inconsistent but not user-breaking. |

---

## 7. Responsive Code Quality

| Area | Status | Notes |
|------|--------|-------|
| Breakpoints | ✅ | Consistent `sm/md/lg` Tailwind prefixes; grids collapse to 1 column on mobile. |
| Mobile nav switch | ✅ | `hidden md:flex` desktop nav vs `md:hidden` hamburger. |
| Hard-coded colours | ⚠️ | `#85CC00` / `#6AA000` repeated **9×** across components (`Button.tsx`, `ProjectDetailModal.tsx`, `ContactCTA` links) instead of the `--accent-primary` hover token. |
| Repeated pattern | ⚠️ | The `radial-gradient` dot background is duplicated in `ContactCTA.tsx:30` and `app/contact/page.tsx:65`. |

---

## 8. Mobile Navigation

| Area | Status | Notes |
|------|--------|-------|
| Toggle/overlay | ✅ | Full-screen `z-40` overlay; nav bar (`z-50`) stays above so the close control remains reachable. |
| Close affordances | ✅ | Hamburger toggles, Escape closes, link click closes. |
| Body scroll lock | ✅ | `overflow-hidden` toggled on `<body>` (`Navigation.tsx:126`). |
| Focus management | ⚠️ | Focus not moved into the menu on open (see §2). |
| Backdrop close | ⚠️ | No click-outside-to-close (overlay *is* the menu); acceptable but less forgiving. |

---

## 9. CSS & Component Duplication

| Area | Status | Notes |
|------|--------|-------|
| **Duplicated maps** | ❌ | `domainColors`, `proofStatusColors`, `artifactLabels`/`artifactTypeIcons` are defined separately in `ProjectDetailContent.tsx`, `ProjectDetailModal.tsx`, **and** `components/ui/ProjectCard.tsx` (3 copies). |
| **Duplicated sections list** | ❌ | `coreSections` array duplicated in `app/work/[slug]/page.tsx` and `ProjectDetailContent.tsx`. |
| **Dead component** | ❌ | `components/ui/ProjectCard.tsx` exists and is exported via `components/ui/index.ts` but is **never rendered** — `ProjectExplorer` inlines its own card. Dead code + the duplication above. |
| Motion variants | ⚠️ | `staggerContainer`/`staggerItem` (`ui/motion-variants.ts`) vs inline `container`/`item` (`ContactCTA.tsx:6-20`) — same pattern redefined. |
| Colour tokens | ⚠️ | See §7 hard-coded `#85CC00`. |

---

## 10. Build & Tests

| Check | Status | Notes |
|-------|--------|-------|
| `npm run typecheck` | ✅ | `tsc --noEmit` clean. |
| `next build` (static) | ✅ | 12/12 pages generated. |
| `npm run build` | ⚠️ | Exits non-zero — `scripts/check-resume.js` rejects the 248-byte stub `resume.pdf`. By design but breaks CI/deploy. |
| **Automated tests** | ❌ | **No test framework** (no jest/vitest/`npm test`). The only script-like check is `scripts/check-resume.js`, a build gate — not a unit/integration test. |
| Lint | ❌ | Pre-existing `next lint` failure (`Invalid project directory …/lint`); `npm run lint` cannot run. |

---

## Must-Fix (P0/P1)

1. **Invalid HTML — `button > h3`** (`ProjectExplorer.tsx:136-197`): replace the card `<button>` with a link/`<article>` + inner link, or move the heading outside the button. Blocks valid markup & clean AT output.
2. **About page missing `<h1>`** (`app/about/page.tsx`): add a top-level heading (e.g., wrap "About Me" as h1 or add a page h1).
3. **No automated tests**: add at least a smoke/unit layer (e.g., Vitest + React Testing Library) and a `test` script; otherwise "build & tests" cannot be verified.
4. **Component duplication / dead `ProjectCard`**: extract `domainColors`/`proofStatusColors`/`artifactLabels`/`coreSections` into a shared module; delete or use `ProjectCard`.

## Should-Fix (P2)

5. Add `role="dialog"`/`aria-modal` to the mobile menu (`#mobile-menu`); move focus to its first item on open.
6. Hide the auto-hiding nav from the tab order when `hidden` (e.g., `inert`/`aria-hidden` + `tabIndex=-1`, or `visibility:hidden`).
7. Make `ScrollProgress` `aria-hidden` (decorative) or keep `progressbar` intentionally.
8. De-duplicate motion variants and replace hard-coded `#85CC00`/`#6AA000` with a CSS token.
9. Return focus to a sensible element after successful form submit.
10. Resolve the pre-existing ESLint config failure so `npm run lint` is meaningful; gate `check-resume.js` so CI doesn't fail on the stub.

## Verified Good

- Skip link, ARIA landmark labels, form `aria-invalid`/`aria-describedby`/`role="alert"`, modal focus trap + restore, mobile-menu Escape/Tab trap, body scroll lock, honeypot, `prefers-reduced-motion` CSS handler (`globals.css:163`), and TypeScript type safety.
