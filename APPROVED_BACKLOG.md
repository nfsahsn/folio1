# Approved Portfolio Implementation Backlog

This backlog merges the initial review, content audit, technical audit, and visual audit into one approved implementation sequence. It removes duplicate findings, rejects unsupported recommendations, and preserves the existing portfolio design and strengths.

## Approved Implementation Backlog

| ID | Original issue IDs | Priority | Problem | Evidence | Exact recommended change | Likely affected files or sections | Expected benefit | Complexity | Regression risk | Acceptance criteria | Assigned agent |
|---|---|---:|---|---|---|---|---|---:|---:|---|---|
| IMP-001 | Initial, TECH-02 | P0 | Resume link points to an unusable CV. | `public/resume.pdf` is 248 bytes and not a reliable PDF/CV; resume is a primary recruiter trust path. | Replace with a real resume PDF, add build-time size check, and add `download` to resume links. | `public/resume.pdf`, `package.json`, resume links in navigation, hero, contact, footer. | Restores recruiter trust and makes CV access reliable. | 2 | 2 | Resume is valid PDF larger than 10KB; all resume links work; build fails if PDF is missing or tiny. | Cohere Mini Coder |
| IMP-002 | Initial, TECH-05 | P0 | Production build and repository hygiene are not reliable. | Next 16 requires Node `>=20.9.0`; local Node is `18.19.1`; generated `.next` artifacts are dirty/tracked risk. | Pin Node `>=20.9.0`, add `.nvmrc`, add `.gitignore`, and remove generated artifacts from tracking. | Repo root, `package.json`, `.gitignore`, `.nvmrc`. | Makes local and deployment builds reproducible. | 3 | 3 | `npm run build` runs on Node `>=20.9.0`; no `.next` files appear in git status. | Poolside M1 |
| IMP-003 | TECH-03 | P0 | Contact form lacks basic anti-spam and request protection. | Contact API currently validates fields and sends email, but has no honeypot, rate limit, or body-size guard. | Add honeypot, request size guard, JSON parse guard, and lightweight IP rate limit. | `app/api/contact/route.ts`, `app/contact/page.tsx`. | Protects contact reliability and reduces spam risk. | 3 | 3 | Honeypot returns 200 without email; burst submissions hit 429; normal form still sends. | Poolside M1 |
| IMP-004 | Initial, CONTENT-04 | P0 | Alpha Science Lab identity is ambiguous. | Page copy says it is not a company, but JSON-LD lists it as an Organization affiliation. | Remove or reframe JSON-LD affiliation and keep visible copy clear that Alpha Science Lab is a personal lab brand. | `app/layout.tsx`, Alpha Lab/contact copy. | Removes false employer/company signal. | 2 | 2 | Structured data no longer implies employer/company; visible copy remains consistent. | GPT-5.5 |
| IMP-005 | Initial, CONTENT-02, VISUAL-03 | P1 | Project credibility depends on visible evidence, but evidence is thin or uneven. | Audits flagged missing hardware/waveform/photo/report proof; Edge AI lacks the same visual completeness as other projects. | Surface only real available visuals; add support for photos, waveforms, reports, and evidence items; avoid unlabeled placeholders. | `data/projects.ts`, `ProjectExplorer`, project case-study rendering. | Makes FPGA/embedded claims more credible to recruiters and interviewers. | 4 | 3 | Each flagship project has visible evidence or an explicit evidence-pending status. | Poolside M1 |
| IMP-006 | Initial, CONTENT-01 | P1 | Hero/About claims may sound inflated if not evidence-linked. | Hero stats include “5 Years Experience,” “15 Projects Completed,” and “Domains Mastered”; About mentions broad “research and industry” claims. | Keep current value proposition, but soften or evidence-link stats and broad claims. | `Hero`, `AboutSection`, `data/projects.ts`. | Prevents inflated-sounding claims while preserving strong identity. | 2 | 2 | Every hero/About claim is backed by CV/project data or reworded conservatively. | GPT-5.5 |
| IMP-007 | Initial | P1 | Personal contribution is not explicit enough in case studies. | User restriction requires distinguishing personal contribution from team/coursework/planned work; current project copy reads mostly as completed ownership. | Add explicit “My contribution” language to project data/case studies and distinguish team, coursework, research, and planned work. | `data/projects.ts`, case-study UI/content. | Improves interviewer clarity and trust. | 3 | 2 | Each case study states personal contribution and avoids implying unsupported ownership. | GPT-5.5 |
| IMP-008 | CONTENT-05, Initial | P1 | Edge AI project has partial proof and a pending report. | `data/projects.ts` lists Quantization Report as pending and proof status as partial. | Link the actual Quantization Report or remove/de-emphasize the pending artifact until ready. | `data/projects.ts`, Edge AI case study. | Reduces abandoned-work signal. | 1 | 1 | No prominent pending artifact appears unless a real report exists. | GPT-5.5 |
| IMP-009 | TECH-01 | P1 | `/work` and `/about` need stronger page-level heading structure. | Technical audit flagged missing route-level `<h1>` structure. | Add one visible page-level `<h1>` per route without changing existing section headings. | `app/work/page.tsx`, `app/about/page.tsx`. | Improves accessibility and SEO. | 1 | 1 | Each route has exactly one logical `<h1>`; heading order passes. | Cohere Mini Coder |
| IMP-010 | VISUAL-03, VISUAL-08, VISUAL-14 | P1 | Project filters and featured thumbnail layout can break scanning on smaller screens. | Visual audit found filter wrapping and fixed-height thumbnail aspect issues. | Make filters horizontally scrollable on mobile/tablet and use stable aspect ratio for thumbnails. | `ProjectExplorer`. | Improves mobile/tablet project browsing. | 3 | 2 | Filters fit in one row or scroll; thumbnails stay proportional at 390, 768, and 1440px. | Poolside M1 |
| IMP-011 | VISUAL-06, VISUAL-11 | P1 | Hero visual disappears below large desktop. | Hero SVG uses `hidden lg:block`; tablet/mobile hero becomes text-heavy. | Show existing visual at tablet sizes; on mobile use compact static visual or reduce empty vertical space. Do not add new animation dependency. | `Hero`. | Improves first impression without redesign. | 3 | 2 | Hero has visual interest at 768px; mobile hero remains compact and readable. | Poolside M1 |
| IMP-012 | VISUAL-05, VISUAL-09, VISUAL-16 | P1 | Tablet skill discovery and touch-target consistency need improvement. | Visual audit found tablet accordions add friction and nav/control targets need verification. | Show skills by default at tablet width and verify 44px touch targets for navigation/capability controls. | `CapabilityMatrix`, `Navigation`. | Faster skill discovery and better accessibility. | 3 | 2 | Tablet skills visible without taps; nav/control targets meet 44px minimum. | Poolside M1 |
| IMP-013 | VISUAL-10, VISUAL-17 | P1 | Contact CTA may feel cramped on tablet/mobile. | Visual audit flagged stats box and three-column contact links as cramped/overflow-prone. | Stack stats and contact links responsively while preserving existing CTA content. | `ContactCTA`, contact page if needed. | Clearer conversion path on smaller screens. | 2 | 2 | Contact CTA is readable at 390px and 768px with no overflow or cramping. | Poolside M1 |
| IMP-014 | VISUAL-15 | P1 | Engineering Domains is long on mobile. | Visual audit found single-column mobile layout makes the section lengthy. | Reduce mobile padding/card density; do not collapse unless accessible and clearly scannable. | `EngineeringDomains`. | Improves mobile scan speed. | 2 | 2 | Mobile section feels shorter while domain labels and metrics remain readable. | Poolside M1 |
| IMP-015 | TECH-04 | P1 | Metadata and link previews are incomplete. | Technical audit flagged missing `metadataBase` and inconsistent OG/Twitter image metadata. | Add `metadataBase`, OG images, and Twitter card images for core routes. | `app/layout.tsx`, route metadata. | Improves SEO and social sharing previews. | 2 | 2 | Build has no metadata warning; key routes render `og:image` and `twitter:image`. | Cohere Mini Coder |
| IMP-016 | TECH-15 | P2 | Images use plain `<img>` where optimization is possible. | Project visuals and cover images render with plain `img` in several components. | Convert project/cover images to `next/image` where dimensions are stable. | Project cards and case-study images. | Performance refinement and less layout shift. | 3 | 2 | No layout shift; images remain visible; Lighthouse image warnings reduced. | Poolside M1 |
| IMP-017 | TECH-06, TECH-08, TECH-14 | P2 | Some code adds maintenance cost. | Technical backlog notes unused code, `as any`, and avoidable client components. | Remove unused components/imports, reduce `as any`, and keep client components only where needed. | Shared components and data utilities. | Cleaner codebase. | 2 | 2 | Typecheck passes; no unused local components remain; behavior unchanged. | Cohere Mini Coder |
| IMP-018 | CONTENT-04, Initial | P2 | Alpha Lab can dilute stronger Research/Work content. | Content audit says Alpha Lab is underdeveloped and competes with Research. | Tighten Lab copy and link it to concrete research/project evidence; do not merge/remove yet. | `AlphaLabSection`, lab page/data. | Improves credibility without structural redesign. | 2 | 1 | Lab reads as a personal research platform and points to concrete evidence. | GPT-5.5 |

## Implementation Batches

### Batch A - P0 Functionality, Trust, And Security

- IMP-001
- IMP-002
- IMP-003
- IMP-004

### Batch B - Recruiter Clarity And Project Content

- IMP-005
- IMP-006
- IMP-007
- IMP-008

### Batch C - Responsive Design And Accessibility

- IMP-009
- IMP-010
- IMP-011
- IMP-012
- IMP-013
- IMP-014

### Batch D - Performance, SEO, And Code Quality

- IMP-015
- IMP-016
- IMP-017

### Batch E - Minor Refinements

- IMP-018

## Rejected Recommendations And Reasons

| Rejected recommendation | Reason |
|---|---|
| Complete redesign | Current design is custom, coherent, and role-appropriate. No audit proves a redesign is necessary. |
| Full hero rewrite from keyword list | Stale finding: current hero already has a value proposition. Only stats and factual support need work. |
| Capability matrix consolidation | Already implemented as three buckets. Only tablet visibility remains approved. |
| Extra animations, typewriter effects, or page transitions | Preference-based and unnecessary for recruiter clarity; could hurt performance and accessibility. |
| Testimonials or social proof | Unsupported unless real quotes exist. Do not invent endorsements. |
| Placeholder visuals as proof | Would weaken credibility. Use only real evidence or clearly labeled pending evidence. |
| Immediate merge/removal of Alpha Lab | Too structural for current evidence. Approved only to clarify and de-emphasize ambiguity first. |
| Mobile menu/footer changes marked “no issue” | Audits found these adequate; no task approved. |

## Existing Elements To Preserve

- Dark engineering visual identity and domain accent colors.
- Current role positioning around FPGA/RTL, embedded, robotics, and edge AI.
- Project filters, metric-forward cards, and case-study structure.
- Evidence-based capability matrix rather than self-rated skill bars.
- Research section structure with active/completed statuses.
- Accessibility foundations: skip link, reduced motion, aria-live filter updates, focus handling, and mobile menu behavior.
- Contact paths: resume, GitHub, LinkedIn, email, and contact form.

## Files That Should Not Be Edited Simultaneously

Avoid parallel edits on these files or sections because changes will conflict easily:

- `data/projects.ts`: content, evidence, project ordering, proof statuses.
- `components/ProjectExplorer.tsx`: visual cards, filters, thumbnails.
- `components/Hero.tsx`: copy, stats, responsive hero visual.
- `app/layout.tsx`: metadata, JSON-LD, resume preload.
- `app/api/contact/route.ts` and `app/contact/page.tsx`: contact flow must be updated together.
- `components/CapabilityMatrix.tsx`: responsive/accessibility and skill content overlap.
- `public/resume.pdf`: replace only once with final CV.

## Recommended Implementation Order

1. Batch A first, because resume, build, security, and false metadata are trust blockers.
2. Batch B next, because project credibility is the main recruiter decision driver.
3. Batch C after content is stable, so responsive work fits final content.
4. Batch D after layout/content stabilizes, to avoid optimizing twice.
5. Batch E last, only if the lab section still feels confusing after evidence updates.

## Required Screenshots After Every Batch

Capture these after each batch:

- Home: 1440px desktop, 768px tablet, 390px mobile.
- Work listing: 1440px, 768px, 390px.
- One flagship case study: 1440px and 390px.
- Contact page/CTA: 1440px and 390px.
- Mobile menu open at 390px.
- After Batch D, capture social preview metadata output or rendered `<head>` evidence for OG/Twitter tags.

## Final Deployment Requirements

- Node runtime is `>=20.9.0`.
- Real `public/resume.pdf` is present and valid.
- `npm run typecheck` passes.
- `npm run build` passes with no metadata warnings.
- `.next`, `node_modules`, local env files, and build artifacts are ignored/not committed.
- All public links resolve: resume, GitHub, LinkedIn, email, project repos, artifacts.
- Contact form tested for valid submit, validation errors, honeypot, and rate limit.
- Mobile screenshots show no overflow at 390px.
- No unsupported project metrics or experience claims remain visible.
