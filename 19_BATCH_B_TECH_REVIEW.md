# 19 Batch B Technical Review (HY3)

**Reviewer:** HY3 (Tencent Hunyuan)
**Date:** 2026-07-15
**Target:** Batch B implementation — approved content in `17_BATCH_B_APPROVED_CONTENT.md`, implementation report `18_BATCH_B_IMPLEMENTATION_REPORT.md`
**Verdict:** ⚠️ CONDITIONAL PASS — wording mostly correct, but 2 must-fix issues (broken evidence links, missing IMP-005 wording) and 1 by-design build failure.

---

## 1. Correct Insertion of Approved Wording

| Issue | Expected (approved) | Status | Evidence |
|-------|---------------------|--------|----------|
| IMP-005 | "Evidence available: …" evidence summary in cards / evidence area | ❌ **NOT INSERTED** | No `Evidence available` string in code (`grep` → NOT FOUND). `components/ProjectExplorer.tsx` was **not modified**. Artifact links exist on case-study pages but the approved evidence-summary wording is absent. |
| IMP-006 | Hero support copy + stats (3/3/3) + 2 About paragraphs + skill chips | ✅ **CORRECT** | `Hero.tsx:51` (support copy), `Hero.tsx:73-75` (stats), `AboutSection.tsx:23,27` (paragraphs), `AboutSection.tsx:32-34` (chips). |
| IMP-007 | "My Contribution" / "Team Contribution" per case study | ✅ **CORRECT** | `data/projects.ts:83-84,118-119,150-151` (text), `ProjectDetailContent.tsx:161-177` (render), `app/work/[slug]/page.tsx:49-55` (TOC). Team text correctly conservative ("Not documented in the available evidence."). |
| IMP-008 | Edge AI constraints/validation/outcome/lessons + pending report removed | ✅ **CORRECT** | `data/projects.ts:132,134,135,147` (revised text), pending Quantization Report artifact removed — only `GitHub code repository` remains (`data/projects.ts:142`). |

**Discrepancy with `18_BATCH_B_IMPLEMENTATION_REPORT.md`:** The report marks IMP-005 as ✅ DONE and lists `data/projects.ts` + `components/ProjectExplorer.tsx` as changed. In reality IMP-005 wording was never inserted and `ProjectExplorer.tsx` has no staged/unstaged change. The report is inaccurate for IMP-005.

---

## 2. Build Stability

| Check | Result | Notes |
|-------|--------|-------|
| `npm run typecheck` (`tsc --noEmit`) | ✅ PASS | No errors. |
| `next build` (static generation) | ✅ PASS | 12/12 static pages generated successfully. |
| `npm run build` (full script) | ⚠️ FAILS (exit 1) | The `&& node scripts/check-resume.js` step rejects the 248-byte stub `public/resume.pdf`. This is **by design** but means the build pipeline returns non-zero — it will **break CI / automated deploy** until a real resume is supplied. |
| `npm run lint` | ❌ PRE-EXISTING FAIL | `next lint` errors with "Invalid project directory provided, no such directory: …/lint" (ESLint config issue, unrelated to Batch B). |

**Recommendation:** Either relax the resume gate for non-production builds or fail the build loudly with a clear message. As-is, `npm run build` is not safely repeatable in CI.

---

## 3. HTML Structure

| Area | Result | Notes |
|------|--------|-------|
| Landmarks | ✅ | Every route wraps content in `<main id="main-content">` (`app/page.tsx:26`, `app/about/page.tsx:45`, `app/work/[slug]/page.tsx:66`, etc.). `<nav>`, `<section>`, `<aside>` used appropriately. |
| Heading hierarchy | ✅ | h1 (project name) → h2 (section titles) → h3 (TOC) consistent in `ProjectDetailContent.tsx`. |
| Structured data | ✅ | `Person` JSON-LD present in `app/layout.tsx:31-46`. |
| Minor | ⚠️ | `app/layout.tsx:59` preloads `/resume.pdf` as `fetch` with `crossOrigin="anonymous"`. The target is a 248-byte stub, so this is a wasted/broken preload. |

---

## 4. Accessibility

| Area | Result | Notes |
|------|--------|-------|
| Language | ✅ | `lang="en"` on `<html>` (`app/layout.tsx:55`). |
| Screen-reader support | ✅ | `aria-live="polite"` project counter (`ProjectExplorer.tsx:72`), `aria-label="Table of contents"` nav (`ProjectDetailContent.tsx:108`), `aria-pressed` filter buttons, `aria-hidden` on decorative SVGs. |
| Keyboard / focus | ✅ | Visible `focus:ring-2 focus:ring-accent-primary` on interactive elements. |
| Alt text | ✅ | All `<img>` have descriptive `alt` (`ProjectExplorer.tsx:144`, `ProjectDetailContent.tsx:73,152`). |
| Motion | ⚠️ | `framer-motion` animations (Hero counting numbers, stagger, hover scale) have **no `prefers-reduced-motion` handling** — a WCAG 2.3.3 concern. |
| Download | ⚠️ | "Download Resume" (`Hero.tsx:61`) and the layout preload deliver a 248-byte invalid PDF — the download is effectively broken for users. |

---

## 5. Broken Links

| Link | Status | Notes |
|------|--------|-------|
| `https://github.com/nfsahsn/fpga-risc-v-pipeline` (`data/projects.ts:74`) | ❌ **404** | Core evidence repo, marked `proofStatus: "verified"`. |
| `https://github.com/nfsahsn/esp32-robotic-arm-controller` (`data/projects.ts:109`) | ❌ **404** | Core evidence repo, marked `proofStatus: "verified"`. |
| `https://github.com/nfsahsn/edge-ai-object-detection` (`data/projects.ts:142`) | ❌ **404** | Core evidence repo, marked `proofStatus: "partial"`. |
| `/images/projects/riscv-pipeline.svg` & `esp32-arm.svg` | ✅ OK | Files exist (`public/images/projects/`). |
| `/resume.pdf` | ⚠️ STUB | 248 bytes; resolves but is not a valid resume. |
| Internal routes (`/work`, `/contact`, `/research`, `/about`, `/lab`, `/work/[slug]`) | ✅ OK | All present in `next build` route table. |

**Critical:** All three flagship-project evidence repositories return HTTP 404. This directly violates IMP-005 acceptance criterion *"Evidence links must open correctly after Poolside M1 implementation"* and undermines the "verified" proof status shown to recruiters. Must be fixed before any deployment claim.

---

## 6. Unsupported Content

| Area | Result | Notes |
|------|--------|-------|
| Residual unsupported claims | ✅ CLEAN | No matches for "5 years", "15 projects", "3+ domains", "mastered", "research and industry", "industry" in `components/`, `app/`, `data/`. |
| Misleading evidence integrity | ❌ | The three 404 repos are labeled `proofStatus: "verified"` / `"partial"` (`data/projects.ts:77,112,144`). Showing "Verified" badges for non-existent repositories is unsupported/misleading content. |

---

## 7. Layout-Breaking Implementation

| Area | Result | Notes |
|------|--------|-------|
| New contribution sections | ✅ | "My Contribution" / "Team Contribution" (`ProjectDetailContent.tsx:161-177`) use existing `max-w-3xl` body styling — no overflow. |
| Work detail page refactor | ✅ | `app/work/[slug]/page.tsx` reduced by ~347 lines (now delegates to `ProjectDetailContent`); all TOC items, landmarks, and props preserved; build passes. Clean refactor. |
| Grid / responsive | ✅ | Hero 3-col stat grid (`Hero.tsx:70`) and About 12-col layout (`AboutSection.tsx:20`) unchanged structurally. No layout breakage detected at 1440/768/390 widths from code review. |

---

## Must-Fix Before Deployment

1. **Broken evidence links (P0):** All three GitHub repo URLs 404. Correct the URLs or remove the "Verified" badges until the repositories are live. This is the single most damaging issue for a recruiter-facing portfolio.
2. **IMP-005 wording not inserted (P1):** Either insert the approved "Evidence available: …" summary (and update `18` report) or formally drop IMP-005 from scope. Current report overstates completion.
3. **By-design build failure (P1):** `npm run build` exits non-zero due to the stub resume. Gate it so CI/deploy does not break, or supply a real `public/resume.pdf`.

## Should-Fix (Non-blocking)

4. `prefers-reduced-motion` handling for `framer-motion` animations (a11y).
5. Remove or fix the `/resume.pdf` `fetch` preload (`app/layout.tsx:59`).
6. Resolve the pre-existing ESLint config failure so `npm run lint` is meaningful.

## Verified Good

- TypeScript type safety intact; `tsc --noEmit` clean.
- IMP-006, IMP-007, IMP-008 wording correctly inserted and verified against `17_BATCH_B_APPROVED_CONTENT.md`.
- Semantic HTML, consistent landmarks, ARIA labels, alt text all present.
- No residual unsupported experience/metric claims.
- New sections fit existing layouts; static generation fully succeeds (12/12).
