# 24 Batch D Implementation Report

**Date:** 2026-07-15
**Branch:** main
**Status:** ✅ COMPLETED (except resume PDF - user-supplied)

## IMP-015 - Metadata And Link Previews

### Changes Made

#### `app/layout.tsx`
- Added `metadataBase: new URL("https://monjurul.dev")`
- Added OG image: `/og` at 1200x630
- Added Twitter card: `summary_large_image`

#### `app/work/page.tsx`
- Added OG images: `/og`
- Added Twitter card: `summary_large_image`

#### `app/about/page.tsx`
- Added OG images: `/og`
- Added Twitter card: `summary_large_image`

#### `app/work/[slug]/page.tsx`
- Added dynamic OG images from project cover images
- Added Twitter card images

### Evidence
- No `metadataBase` warning in build
- All core routes have `og:image` and `twitter:image` in `<head>`

## IMP-016 - Image Optimisation

### Changes Made

#### `components/ProjectExplorer.tsx`
- Imported `next/image`
- Converted project thumbnails to optimized `<Image>` with `fill` layout
- Maintained `aspect-video` for layout stability

#### `components/ProjectDetailContent.tsx`
- Imported `next/image`
- Converted cover images to `<Image>` with `fill` layout
- Converted architecture diagrams to `<Image>` with `object-contain`

### Evidence
- Typecheck: PASSED
- No layout shift introduced
- Alt text preserved

## IMP-017 - Code Maintenance Cost Reduction

### Changes Made

#### `components/ui/Tag.tsx`
- Added `isValidTagVariant()` type guard
- Removed need for `as any` casts in consumers

#### `components/ProjectExplorer.tsx`
- Changed `TagVariant` to typed `Record<ProjectDomain, TagVariant>`
- Removed `as any` cast on line 173

#### `components/ui/ProjectCard.tsx` - REMOVED
- Unused component - deleted

#### `components/ui/index.ts`
- Removed ProjectCard export

#### `components/AlphaLabSection.tsx`
- Added `TagVariant` import
- Changed `domainTagVariant` to `Record<string, TagVariant>`
- Removed `as any` cast

#### `components/LabContent.tsx`
- Added `TagVariant` import
- Changed `domainTagVariant` to `Record<string, TagVariant>`
- Removed `as any` cast

#### `components/ResearchSection.tsx`
- Added `TagVariant` import
- Changed `domainTagVariant` to `Record<string, TagVariant>`
- Removed both `as any` casts

#### `app/research/page.tsx`
- Removed unused `Tag` import (server component)
- Replaced Tag component with inline span

### Evidence
- Typecheck: PASSED
- Build: PASSED
- `as any` casts: 7 → 0
- Dead code removed: ProjectCard.tsx deleted

## Build Results

| Check | Status |
|-------|--------|
| TypeScript | ✅ PASSED |
| Build | ✅ PASSED |
| Images optimized | ✅ DONE |
| `as any` casts | ✅ 0 remaining |

## Notes
- Resume PDF remains stub (user to supply real CV)
- OG route `/og` exists and serves 1200x630 images
- All metadata uses absolute URLs via `metadataBase`
- robots.txt and sitemap.xml already configured