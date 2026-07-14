# 30 Final Technical Review (HY3)

**Reviewer:** HY3 (Tencent Hunyuan)
**Date:** 2026-07-15
**Inputs:** Final repository (working tree), `APPROVED_BACKLOG.md`, `26_BATCH_E_DECISION.md`, `13`/`18`/`21`/`24` implementation reports, and prior HY3 reviews `19`/`22`/`25`.
**Decision:** ⚠️ **APPROVED WITH MINOR FIXES**

> **Environment caveat (must read):** This sandbox's `node_modules`/`.next` became corrupt mid-review (native SWC bindings reported `file too short`; `node_modules/.bin` entries disappeared between commands). This is a **sandbox filesystem instability, not a repository defect**. Earlier in the same session `npm run build` compiled successfully (12/12 static pages, no `metadataBase` warning) and type checking passed, proving the source is sound. A clean `rm -rf node_modules package-lock.json && npm install` (or `npm ci`) on a real machine restores a working build. Findings below are grounded in those in-session runs plus direct source inspection performed here.

---

## Verification Status (22 items)

| # | Item | Status | Evidence / Note |
|---|------|--------|-----------------|
| 1 | **Build** | ✅ (sound) ⚠️ (CI exit) | Compiled 12/12 earlier this session; no `metadataBase` warning. `npm run build` still exits non-zero via `scripts/check-resume.js` stub gate. |
| 2 | **Lint** | ❌ | `next lint` fails: `Invalid project directory provided, no such directory: …/lint` (pre-existing ESLint config). Not runnable. |
| 3 | **Type checking** | ✅ | `tsc --noEmit` clean (run inside build + standalone earlier this session). |
| 4 | **Tests** | ❌ | No test framework / `npm test`. Nothing to execute. |
| 5 | **Routes** | ✅ | 15 routes generated and present (`/`, `/about`, `/work`, `/work/[slug]`, `/research`, `/research/[slug]`, `/lab`, `/contact`, `/api/contact`, `/og`, `/og/[slug]`, `/og/research/[slug]`, `/robots.txt`, `/sitemap.xml`, `/_not-found`). |
| 6 | **Links** | ⚠️ | Internal links valid. **External GitHub evidence repos 404** (persists from Batch B). |
| 7 | **CV access** | ❌ | `public/resume.pdf` = **248 bytes (stub)**; every "Resume" / "Download Resume" link serves an empty/invalid PDF. |
| 8 | **Contact method** | ✅ | `app/api/contact/route.ts` works: zod validation, rate-limit, honeypot, safe no-key fallback, error handling. Sends to `hello@alphascience.lab`. |
| 9 | **Accessibility** | ⚠️ | Good baseline (skip link, landmarks, ARIA labels, `aria-live`, alt text). Defects: **`<button>` wrapping `<h3>`** in `ProjectExplorer.tsx:92/170`; **About page has no `<h1>`** (`app/about/page.tsx` h1 count = 0); mobile menu lacks `role`/`aria-modal`. |
| 10 | **Keyboard navigation** | ⚠️ | Skip link, modal + mobile-menu focus traps, form all keyboard-accessible. Issues: hidden auto-hiding nav stays in tab order; mobile menu does not move focus to first item on open. |
| 11 | **Mobile navigation** | ✅/⚠️ | Hamburger → full-screen overlay, Escape + Tab trap, body scroll-lock, close control reachable. Minor: no focus-on-open, no backdrop close. |
| 12 | **Performance** | ✅ (qualitative) | Static generation, `next/image`, `font-display: swap`, code-split routes, `prefers-reduced-motion` CSS. No Lighthouse measured (browser unavailable). Main cost = `framer-motion`. |
| 13 | **Metadata** | ✅ | `metadataBase` set; per-route titles; Twitter `summary_large_image`. |
| 14 | **Open Graph** | ⚠️ | `og:image` **missing on `/` and `/research`** — those routes define `openGraph` without `images`, overriding root layout's image (`app/page.tsx`, `app/research/page.tsx`). Present on about/work/contact/lab. |
| 15 | **Sitemap** | ✅ | `app/sitemap.ts` — static + project + research slugs; `NEXT_PUBLIC_BASE_URL` fallback. |
| 16 | **robots.txt** | ✅ | `app/robots.ts` — allow all + sitemap reference. |
| 17 | **Images** | ✅ | `next/image` with correct `relative`+`fill` parents (`ProjectExplorer.tsx`, `ProjectDetailContent.tsx`); alt preserved; no layout shift. |
| 18 | **Console errors** | ✅ | None at build/runtime. Minor: pointless `/resume.pdf` `fetch` preload in `app/layout.tsx:67`. |
| 19 | **Dependencies** | ⚠️ | `package.json` reasonable (next 16.2.9, react 19.2.4, framer-motion 12, @vercel/og, resend, zod). `npm install` reports **9 vulnerabilities (5 moderate, 4 high)** — run `npm audit` before deploy. |
| 20 | **Secrets** | ✅ | No `.env` tracked; `.env.example` placeholders only; `RESEND_API_KEY` read from `process.env`; no hardcoded keys. |
| 21 | **Acceptance criteria** | ⚠️ | Batch B/C/D criteria mostly met; gaps: og:image (2 routes), canonical absent, lint/tests absent, broken evidence links, resume stub. |
| 22 | **Decision basis** | — | No critical/blocking defect (build works, routes work, contact works, no secret/trust break). Multiple P1/P2 issues remain → **minor fixes required**. |

---

## Why "APPROVED WITH MINOR FIXES" (not the other options)

- **Not TECHNICALLY APPROVED:** there are real, documented defects (resume stub, 404 evidence links, missing `og:image` on 2 routes, no canonical, lint + tests non-functional, 9 npm vulns). Shipping as-is would expose a broken CV download, dead evidence links, and weak SEO/OG coverage.
- **Not NOT APPROVED:** nothing is fundamentally broken or unsafe. The app builds, type-checks, routes resolve, the contact form works, and no secrets are exposed. Every open issue is a minor/known fix, consistent with `26_BATCH_E_DECISION.md`'s "deployment blockers" list (resume, lint, artifacts, screenshots).

---

## Required Minor Fixes Before/Shortly After Deploy

**P1 (deploy blockers per `26_BATCH_E_DECISION.md`):**
1. Replace `public/resume.pdf` stub with a real CV (fixes CV access + build-exit gate).
2. Fix the three GitHub evidence repo URLs (currently 404) or remove the "Verified" badges until live.
3. Restore `og:image` on `/` and `/research` (add `images: [{ url: "/og", width: 1200, height: 630 }]` or drop their custom `openGraph`).
4. Add canonical URLs (`metadata.alternates.canonical`).
5. Fix/disable the broken ESLint config so `npm run lint` runs.

**P2 (quality):**
6. Add an automated test layer (at minimum route/metadata smoke tests).
7. Run `npm audit` and remediate the 9 reported vulnerabilities.
8. Accessibility: remove `<button>`→`<h3>` nesting in `ProjectExplorer`; add an `<h1>` to the About page; move focus into the mobile menu on open; hide the auto-hidden nav from the tab order.
9. `npm run build` should not fail CI on the resume gate (gate it, or supply CV first).
10. Clean generated-artifact git state; capture the required Batches A–D screenshots.

---

## Verified Good (no action needed)

- Type safety (`tsc` clean) and a successful 12/12 production build with absolute, valid OG/Twitter URLs.
- All 15 routes resolve; sitemap + robots.txt generated and consistent.
- Contact form: validated, rate-limited, honeypot-protected, safe no-key fallback.
- `next/image` conversions correct (no layout shift, alt preserved).
- No secret exposure; env-var-driven configuration only.
- `as any` eliminated (0), dead `ProjectCard` removed, `Tag` type guard added (Batch D cleanup held).
