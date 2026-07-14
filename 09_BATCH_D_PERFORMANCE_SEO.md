# 09 Batch D - Performance, SEO, And Code Quality

Batch D improves metadata, image handling, and maintainability after content and UI are stable. Poolside M1 owns all repository implementation. HY3 and MiMo v2.5 review only.

## Batch Gate

- Start only after Batch C screenshots and accessibility checks pass.
- Do not rewrite project copy in this batch unless needed to fix metadata or alt text.

## IMP-015 - Metadata And Link Previews Are Incomplete

- **Issue ID:** IMP-015
- **Priority:** P1
- **Batch:** D
- **Files likely affected:** `app/layout.tsx`, route metadata files, OG route references
- **Dependencies:** Confirm canonical live URL or approved default base URL before implementation.
- **Required change:** Add `metadataBase`, OG images, and Twitter card images for core routes.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** Build has no `metadataBase` warning; key routes render `og:image` and `twitter:image`; URLs are absolute and valid.
- **Required validation:** Run `npm run build` on Node `>=20.9.0`; inspect rendered `<head>` for home, work, project, research, about, lab, and contact routes.
- **Required screenshots:** Metadata/head evidence or social preview capture for home, one project case study, one research page, and contact page.
- **Rollback condition:** Roll back if metadata breaks build, creates invalid URLs, or points social cards to missing images.

## IMP-016 - Images Use Plain `img` Where Optimization Is Possible

- **Issue ID:** IMP-016
- **Priority:** P2
- **Batch:** D
- **Files likely affected:** `components/ProjectExplorer.tsx`, `components/ProjectDetailContent.tsx`, any stable project image components
- **Dependencies:** Final image assets and dimensions from Batches B and C.
- **Required change:** Convert project/card/cover images to `next/image` where dimensions are stable and no layout shift is introduced.
- **Implementation agent:** Poolside M1
- **Review agent:** MiMo v2.5
- **Acceptance criteria:** Images remain visible; no layout shift; alt text remains meaningful; Lighthouse/image warnings are reduced where measurable.
- **Required validation:** Run `npm run typecheck`; run `npm run build`; HY3 checks rendered image output; MiMo checks visual screenshots.
- **Required screenshots:** Project grid and case-study images at 1440px, 768px, and 390px.
- **Rollback condition:** Roll back if image crops become misleading, images fail to load, or layout becomes unstable.

## IMP-017 - Code Maintenance Cost Should Be Reduced

- **Issue ID:** IMP-017
- **Priority:** P2
- **Batch:** D
- **Files likely affected:** Shared components, data utilities, unused components/imports, TypeScript casts
- **Dependencies:** Avoid touching files being actively edited by content or UI batches.
- **Required change:** Remove unused components/imports, reduce `as any`, and keep client components only where needed.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** Typecheck passes; behavior is unchanged; no unused local components remain where removal is safe; no broad refactor is introduced.
- **Required validation:** Run `npm run typecheck`; run `npm run build`; run lint if available and configured; compare key page behavior manually.
- **Required screenshots:** Home, work, one case study, and contact page at 1440px and 390px to confirm no visible regression.
- **Rollback condition:** Roll back if cleanup changes user-visible behavior, removes reusable components still referenced by planned work, or creates type/build errors.

## Batch D Review Flow

1. Poolside M1 implements metadata, image, and code-quality tasks.
2. HY3 verifies build, metadata, TypeScript, lint, and regression checks.
3. MiMo v2.5 verifies image and visual-regression screenshots.
4. GPT-5.5 gives deployment approval after HY3 and MiMo sign off.
