# 26 Batch E Decision

Prepared for GPT-5.5 orchestration review.

## Inputs Reviewed

- `10_BATCH_E_OPTIONAL.md`
- `13_BATCH_A_IMPLEMENTATION_REPORT.md`
- `18_BATCH_B_IMPLEMENTATION_REPORT.md`
- `21_BATCH_C_IMPLEMENTATION_REPORT.md`
- `24_BATCH_D_IMPLEMENTATION_REPORT.md`
- Current Alpha Lab text in `components/AlphaLabSection.tsx`, `app/lab/page.tsx`, and `data/lab.ts`

## Completed Implementation Context

- Batch A removed the JSON-LD Alpha Science Lab affiliation risk.
- Current homepage and lab page copy explicitly says: "Research-driven engineering platform - not a company."
- Batch B improved recruiter-facing project content and contribution clarity.
- Batch C improved responsive/accessibility behavior.
- Batch D completed metadata, image optimization, and code cleanup.

## Remaining Deployment Issues Outside Batch E

- `public/resume.pdf` remains a 248-byte stub and must be replaced before deployment.
- `npm run lint` still fails because of a pre-existing ESLint script/config issue.
- Required screenshots from Batches A-D are still marked as manual/not captured in implementation reports.
- Some prior generated `.next` artifact state may still need repository hygiene review.

These issues should take priority over optional Batch E refinement.

## Decision Summary

| Issue ID | Decision | Reason |
|---|---|---|
| IMP-018 | Move to future backlog | Current Alpha Lab copy is already clear enough for deployment, the company-affiliation risk was fixed in Batch A, and the remaining improvement is low-impact compared with unresolved deployment blockers. |

## IMP-018 Decision Detail

**Issue ID:** IMP-018

**Original batch:** Batch E

**Priority:** P2

**Decision:** Move to future backlog

**Page:** Homepage and Lab page

**Section:** Alpha Science Lab

**Files likely affected if implemented later:**

- `components/AlphaLabSection.tsx`
- `app/lab/page.tsx`
- `data/lab.ts`

**Current state:**

```text
Research-driven engineering platform - not a company. Supporting technical projects, writing, and open hardware exploration.
```

The current section already frames Alpha Science Lab as a personal research platform, not a company. It also lists FPGA, Edge AI, and RISC-V initiatives and links repositories where available.

**Why not implement before deployment:**

- It is not a broken-functionality, trust, security, accessibility, performance, or SEO blocker.
- The strongest recruiter work is already in Work, case studies, and evidence sections.
- Additional Alpha Lab copy changes could distract from unresolved deployment blockers, especially the missing real resume.
- The task risks spending time on a low-impact section while the portfolio still needs final CV, lint, screenshot, and deployment validation.

**Future backlog recommendation:**

If revisited later, tighten Alpha Lab by connecting each initiative to an existing project or research note:

```text
Alpha Science Lab is my personal research label for open hardware notes, toolchain experiments, and project writeups. It is not an employer or company.
```

For each initiative, add only verified links:

- Open Hardware FPGA Toolkit: link only if the repo is public and has meaningful content.
- Edge AI Benchmark Suite: link only if the repo/report exists and supports the benchmark claim.
- RISC-V Education Resources: keep as exploring unless materials are published.

**Acceptance criteria for future implementation:**

- Alpha Lab remains clearly framed as personal research, not a company.
- Every initiative links to a real project, research note, repo, or artifact.
- No new project result, metric, organization, or collaboration claim is introduced.
- The section does not compete visually or structurally with flagship Work content.
- Typecheck passes and screenshots show no layout regression at 1440px, 768px, and 390px.

**Required validation if implemented later:**

- GPT-5.5 recruiter clarity review.
- Gemini 3.1 Pro evidence verification for every linked initiative.
- HY3 typecheck/build review.
- MiMo v2.5 visual review of homepage Alpha Lab and Lab page at 1440px, 768px, and 390px.

**Required screenshots if implemented later:**

- Homepage Alpha Lab section at 1440px, 768px, and 390px.
- Lab page top section and initiative list at 1440px, 768px, and 390px.

**Rollback condition if implemented later:**

- Roll back if Alpha Lab becomes more company-like, less credible, visually dominant over Work, or introduces unsupported links/claims.

## Rejected Batch E Changes

No Batch E task is fully rejected. IMP-018 is useful but deferred.

## Deployment Recommendation

Do not run Batch E before deployment. Focus next on:

1. Replace the resume stub with a real CV.
2. Fix or document the lint script/config issue.
3. Clean remaining generated-artifact git state.
4. Capture required screenshots from Batches A-D.
5. Run final HY3 technical validation and GPT-5.5 recruiter/deployment approval.
