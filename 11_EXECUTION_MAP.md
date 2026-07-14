# 11 Portfolio Improvement Execution Map

This file maps the approved backlog into an executable multi-agent workflow. It is a planning artifact only. Do not implement code from this document unless explicitly instructed.

## Agent Responsibilities

| Agent | Responsibility |
|---|---|
| GPT-5.5 | Orchestration, content writing direction, conflict resolution, final recruiter review, deployment approval. |
| Poolside M1 | All repository implementation, including coding, responsive design, accessibility, SEO, metadata, tests, performance, and content insertion. |
| Gemini 3.1 Pro | Project-evidence analysis, CV/GitHub/portfolio comparison, verified vs unsupported claims. |
| HY3 | Technical review, acceptance-criteria verification, regression detection, build/lint/test/accessibility review. |
| MiMo v2.5 | Visual review, responsive screenshot comparison, visual-regression detection. |

## Assignment Rule

All repository changes are assigned to Poolside M1. Gemini 3.1 Pro, HY3, MiMo v2.5, and GPT-5.5 review, approve, reject, or resolve conflicts only. They do not edit repository files.

## Batch Sequence

1. **Batch A - Critical:** IMP-001, IMP-002, IMP-003, IMP-004.
2. **Batch B - Content:** IMP-005, IMP-006, IMP-007, IMP-008.
3. **Batch C - UI and Accessibility:** IMP-009, IMP-010, IMP-011, IMP-012, IMP-013, IMP-014.
4. **Batch D - Performance and SEO:** IMP-015, IMP-016, IMP-017.
5. **Batch E - Optional:** IMP-018.

## Execution Dependencies

- Batch A must pass before any recruiter-facing content or UI refinement.
- Batch B must pass before Batch C, because responsive layout should fit final content.
- Batch C must pass before Batch D, because image optimization and code cleanup should not chase unstable layouts.
- Batch E should run only if Alpha Lab remains confusing after earlier fixes.

## File Locking Rules

Do not edit these files simultaneously across batches:

- `data/projects.ts`
- `components/ProjectExplorer.tsx`
- `components/Hero.tsx`
- `app/layout.tsx`
- `app/api/contact/route.ts`
- `app/contact/page.tsx`
- `components/CapabilityMatrix.tsx`
- `public/resume.pdf`

If one of these files is active in a batch, Poolside M1 must finish and HY3 or the assigned review agent must sign off before the next batch touches it.

## Batch Review Gates

### Batch A Gate

- HY3 verifies resume access, Node/build hygiene, contact hardening, and technical acceptance criteria.
- GPT-5.5 verifies Alpha Science Lab identity clarity and approves trust posture.
- Orchestration confirms no non-Batch-A changes are mixed in.

### Batch B Gate

- Gemini 3.1 Pro verifies project evidence against CV, GitHub, reports, images, and demos.
- GPT-5.5 verifies recruiter clarity, contribution wording, and factual consistency.
- Orchestration rejects unsupported metrics, placeholder proof, and invented experience.

### Batch C Gate

- MiMo v2.5 compares required screenshots at 1440px, 768px, and 390px.
- HY3 verifies accessibility, focus order, heading structure, reduced motion, and touch targets.
- Orchestration confirms existing visual strengths are preserved.

### Batch D Gate

- HY3 verifies `npm run typecheck`, `npm run build`, metadata output, image behavior, and regression risk.
- MiMo v2.5 verifies visual screenshots after image/performance changes.
- GPT-5.5 gives deployment approval only after HY3 and MiMo sign off.

### Batch E Gate

- GPT-5.5 decides whether optional Alpha Lab refinement is necessary.
- Gemini verifies any evidence links.
- Orchestration approves or rejects the optional change.

## Required Validation Commands

Run these where applicable after each implementation batch:

- `npm run typecheck`
- `npm run build` on Node `>=20.9.0`
- `npm run lint` only if the lint script is known to work in the current Next version and environment
- Manual link checks for resume, GitHub, LinkedIn, email, project repos, and evidence artifacts
- Contact API checks for valid submit, invalid submit, honeypot, malformed JSON, oversized body, and rate limit

## Required Screenshots

After every batch, capture:

- Home at 1440px, 768px, and 390px.
- Work listing at 1440px, 768px, and 390px.
- One flagship case study at 1440px and 390px.
- Contact page or Contact CTA at 1440px and 390px.
- Mobile menu open at 390px.

After Batch D, also capture:

- Rendered `<head>` metadata evidence or social preview evidence for home, work/project, research, about/lab/contact where applicable.

## Conflict Resolution Policy

- If content credibility conflicts with visual polish, content credibility wins.
- If performance/accessibility conflicts with animation or decoration, performance/accessibility wins.
- If a claim cannot be verified, soften it or remove it.
- If a task risks a complete redesign, pause and escalate to GPT-5.5 and Orchestration.
- If evidence is unavailable, do not fabricate. Mark as pending or omit.

## Rollback Policy

Rollback a batch if:

- Any P0 functionality regresses.
- Resume, contact, navigation, or project case-study access breaks.
- Build/typecheck fails without an approved environmental cause.
- Mobile layout overflows at 390px.
- Accessibility foundations regress.
- Unsupported claims or misleading evidence are introduced.

## Deployment Approval Checklist

GPT-5.5 can approve deployment only after:

- HY3 confirms typecheck and build pass on Node `>=20.9.0`.
- HY3 confirms contact form hardening and no major regression.
- Gemini confirms no visible unsupported claims remain.
- MiMo confirms required screenshots show no serious responsive or visual regression.
- Orchestration confirms only approved backlog tasks are included.
- Real `public/resume.pdf` is present and accessible.
