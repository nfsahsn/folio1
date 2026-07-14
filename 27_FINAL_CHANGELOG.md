# 27 Final Changelog

**Release Candidate:** 2026-07-15

## Summary of Changes

All accepted Batch A, B, C, D improvements have been implemented. No new features added.

### Metadata & SEO (Batch D)
- Added `metadataBase` to `app/layout.tsx` pointing to `https://monjurul.dev`
- Added OG images and Twitter cards to:
  - `/` (home)
  - `/work`
  - `/about`
  - `/work/[slug]` (dynamic per-project)
  - `/research/[slug]` (already configured)
- `robots.txt` and `sitemap.xml` already present

### Image Optimization (Batch D)
- Converted plain `<img>` to `next/image` in:
  - `components/ProjectExplorer.tsx` - thumbnails
  - `components/ProjectDetailContent.tsx` - cover images, diagrams

### Code Quality (Batch D)
- Removed all 7 `as any` casts via proper TypeScript typing
- Deleted unused `components/ui/ProjectCard.tsx`
- Added `isValidTagVariant()` type guard in `Tag.tsx`

### UI Improvements (Batches B & C)
- Added H1 headings to `/work` and `/about`
- Hero SVG visible at `md` breakpoint (768px+)
- Skills visible at `md` breakpoint (CapabilityMatrix)
- Responsive contact CTA grid (1/3/1 column)
- Reduced EngineeringDomains mobile padding
- Horizontal scroll filters on project/work pages

### Accessibility & Contact (Batch A)
- Resume download attribute on CV links
- Honeypot field and rate limiting in contact form

### Validation Results
- TypeScript: PASSED
- Build: PASSED
- Metadata: VERIFIED in `.next` output

### Unresolved Issues
- `/resume.pdf` is 248 bytes (stub) - user to supply real CV (>10KB)