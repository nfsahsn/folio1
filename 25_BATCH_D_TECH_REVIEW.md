# 25 Batch D Technical Review (HY3)

**Reviewer:** HY3 (Tencent Hunyuan)
**Date:** 2026-07-15
**Inputs reviewed:** `09_BATCH_D_PERFORMANCE_SEO.md`, `12_BASELINE_REPORT.md`, `24_BATCH_D_IMPLEMENTATION_REPORT.md`, and the live repository (working tree).
**Verdict:** ⚠️ CONDITIONAL PASS — IMP-016 (images) and IMP-017 (code maintenance) fully met; IMP-015 (metadata) is mostly met but two routes drop `og:image` due to an `openGraph` override bug and **canonical URLs are entirely absent**. Build-exit/lint/test gaps persist from prior batches.

---

## 1. Build

| Item | Status | Evidence |
|------|--------|----------|
| `next build` (Turbopack) | ✅ | `✓ Compiled successfully`; `✓ Generating static pages (12/12)`; **no `metadataBase` warning**. |
| Full `npm run build` | ⚠️ | Exits non-zero — `scripts/check-resume.js` rejects the 248-byte stub `resume.pdf`. By design; breaks CI. |

## 2. Lint

❌ **FAILED (pre-existing).** `npm run lint` → `next lint` errors with `Invalid project directory provided, no such directory: …/lint` (ESLint config issue). Not addressed by Batch D; `as any` cleanup (IMP-017) cannot be lint-verified.

## 3. Type Checking

✅ `tsc --noEmit` clean (also run inside `next build`: `Finished TypeScript in 3.9s`).

## 4. Tests

❌ **None configured.** No test framework (jest/vitest/`npm test`). `09_BATCH_D` lists no test task, but the Batch-D review prompt requires verification — there is nothing to run. Only `scripts/check-resume.js` exists (a build gate, not a test).

## 5. Routes

✅ All 15 routes present and generated (from `next build` route table):
`/`, `/about`, `/work`, `/work/[slug]`, `/research`, `/research/[slug]`, `/lab`, `/contact`, `/api/contact`, `/og`, `/og/[slug]`, `/og/research/[slug]`, `/robots.txt`, `/sitemap.xml`, `/_not-found`.

## 6. Metadata

✅ `metadataBase` set (`app/layout.tsx:21`); per-route `title` set on every route; Twitter `summary_large_image` configured globally and per-route.

## 7. Open Graph

| Route | `og:image` | `twitter:image` | Note |
|-------|-----------|-----------------|------|
| `/` (home) | ❌ **MISSING** | ✅ | `app/page.tsx:16-21` defines its own `openGraph` **without `images`**, overriding root layout's `og:image`. Rendered `index.html` has no `<meta property="og:image">`. |
| `/research` | ❌ **MISSING** | ✅ | `app/research/page.tsx:9-12` same override bug → no `og:image`. |
| `/about`, `/work`, `/contact`, `/lab`, `/_not-found` | ✅ | ✅ | Inherit/define `/og` correctly. |
| `/work/[slug]` | ✅ (cover PNG) | ✅ | Uses `project.coverImage` (valid file). |
| `/research/[slug]` | ✅ | ✅ | Uses `/og/research/${slug}`. |

**Root cause:** When a route defines `openGraph` without `images`, it overrides the parent layout's `openGraph.images`. Fix: either remove the custom `openGraph` on `app/page.tsx`/`app/research/page.tsx` (inherit) or add `images: [{ url: "/og", width: 1200, height: 630 }]`.

## 8. Canonical URLs

❌ **Absent on every route.** No `<link rel="canonical">` in any prerendered HTML; no `alternates.canonical` in code (grep for `alternates|canonical` → NONE). `metadataBase` affects OG/Twitter absolute URLs but does **not** emit a canonical tag. Add `metadata.alternates = { canonical: … }` (per route or via a shared base) for SEO.

## 9. Sitemap

✅ `app/sitemap.ts` — static routes + project slugs + research slugs; uses `NEXT_PUBLIC_BASE_URL` (defaults to `https://monjurul.dev`). Output `/sitemap.xml` generated.

## 10. robots.txt

✅ `app/robots.ts` — `allow: "/"` for all agents; `sitemap: "https://monjurul.dev/sitemap.xml"`. Output `/robots.txt` generated. (Domain is hardcoded; acceptable but not env-driven.)

## 11. Structured Data

✅ JSON-LD `Person` injected in `app/layout.tsx:39-71` (`@context`, `name`, `jobTitle`, `knowsAbout`). Decorative SVGs are `aria-hidden`. Note: only `Person` type — no `Project`/`WebSite`/`BreadcrumbList` schema, but that is beyond Batch D scope.

## 12. Images

✅ IMP-016 implemented correctly:
- `components/ProjectExplorer.tsx:156-160` — `<Image fill>` inside `relative aspect-video` parent (no layout shift).
- `components/ProjectDetailContent.tsx:71-75` (cover) and `:151-156` (diagram) — `<Image fill>` inside `relative aspect-video`; diagram uses `object-contain`. `alt` required by `next/image` (typecheck passed ⇒ present).
- Cover/thumbnail PNGs are large (~724 KB / 736 KB) but are served via the optimizer. Visual regression (MiMo) still pending.

## 13. Dependencies

✅ `package.json` is reasonable: `next@16.2.9`, `react@19.2.4`, `framer-motion@^12.40.0`, `@vercel/og@^0.11.1`, `resend@^6.12.4`, `zod@^4.4.3`. No obviously malicious or deprecated pins. **Recommendation:** run `npm audit` before deploy (not executed here — network).

## 14. Bundle Impact

⚠️ Turbopack build output does **not** print per-route First Load JS sizes. Total client artifact: `~1.6 MB` in `.next/static` (~1.2 MB JS). The dominant cost is `framer-motion` + `next/font`. No obvious regression vs baseline; recommend enabling size reporting (webpack or `@next/bundle-analyzer`) for ongoing tracking.

## 15. Broken Links

| Link | Status |
|------|--------|
| GitHub project repos (`fpga-risc-v-pipeline`, `esp32-robotic-arm-controller`, `edge-ai-object-detection`) | ❌ **404** (persists from Batch B/C; not a Batch-D item but blocks "evidence links open correctly"). |
| `/resume.pdf` | ⚠️ Stub (248 B). |
| `/og`, `/og/[slug]`, `/og/research/[slug]` | ✅ Valid image routes (edge runtime; graceful fallback for unknown slug). |
| LinkedIn / GitHub profile / email | External; not re-verified this batch. |
| Sitemap/robots internal URLs | ✅ Valid. |

## 16. Console Errors

✅ No build/runtime errors emitted. Minor: `app/layout.tsx:67` preloads `/resume.pdf` as `fetch` with `crossOrigin="anonymous"` — a same-origin fetch of a stub PDF; harmless but pointless until a real resume exists.

## 17. No Secret Exposure

✅ Verified:
- No `.env`/`.env.local` tracked (`git ls-files` clean; `.gitignore:11-13` excludes them).
- `.env.example` contains only placeholders (`RESEND_API_KEY=re_xxx…`, `NEXT_PUBLIC_BASE_URL=…`).
- No hardcoded API keys in `components`/`app` (grep for `sk-…`/key assignment → none).
- `RESEND_API_KEY` read from `process.env` at runtime; email send is skipped safely when unset.

## 18. Acceptance Criteria (from `09_BATCH_D`)

| Issue | Criterion | Result |
|-------|-----------|--------|
| IMP-015 | No `metadataBase` warning | ✅ Met |
| IMP-015 | Key routes render `og:image` + `twitter:image`, absolute/valid | ⚠️ **Partial** — `og:image` missing on `/` and `/research` (override bug). |
| IMP-015 | Canonical URLs | ❌ Not implemented. |
| IMP-016 | Images optimized, no layout shift, alt preserved | ✅ Met (visual sign-off by MiMo still pending). |
| IMP-017 | `as any` → 0, dead code removed, typecheck/build pass | ✅ Met (`as any` = 0; `ProjectCard.tsx` deleted; `Tag.tsx` type guard added). |

---

## Must-Fix (P0/P1)

1. **Restore `og:image` on `/` and `/research`** (`app/page.tsx:16`, `app/research/page.tsx:9`): add `images: [{ url: "/og", width: 1200, height: 630 }]` or drop the custom `openGraph` so the root layout's image is inherited. *Required for IMP-015 acceptance.*
2. **Add canonical URLs** via `metadata.alternates.canonical` (e.g., a shared base in `layout.tsx` + per-route overrides). *Required for SEO verification.*
3. **Persisting broken evidence links:** the three GitHub repo URLs still return 404 — not a Batch-D task but blocks the earlier "evidence links must open correctly" criterion.

## Should-Fix (P2)

4. Fix `npm run build` exit code (gate the resume check so CI doesn't fail on the stub) and the ESLint config so `npm run lint` runs.
5. Add an automated test layer (at minimum a metadata/route smoke test) — current "tests" = none.
6. Remove the pointless `/resume.pdf` `fetch` preload (`app/layout.tsx:67`) or point it at a real file.
7. Wire `work/[slug]` OG to the dedicated `/og/[slug]` route (currently orphaned; project pages use the raw cover PNG instead).
8. Run `npm audit` and add bundle-size reporting before deploy.

## Verified Good

- `metadataBase` resolves all OG/Twitter URLs to absolute, valid `https://monjurul.dev/…`.
- `next/image` conversions use correct `relative` + `fill` parents (no layout shift); `alt` preserved.
- `as any` eliminated (0 remaining); `ProjectCard` dead component removed; `Tag` type guard added.
- Sitemap + robots.txt generated and internally consistent.
- No secret exposure; env-var-driven config only.
- Type check and production build succeed (12/12 static pages).
