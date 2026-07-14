# 10 Batch E - Optional Refinement

Batch E is optional and should run only if Alpha Lab remains confusing after Batches A and B. Poolside M1 owns all repository implementation. GPT-5.5 and Gemini 3.1 Pro review only.

## Batch Gate

- Start only after Batches A through D pass.
- Do not remove or merge Alpha Lab unless GPT-5.5 and Orchestration explicitly approve a new scope.

## IMP-018 - Alpha Lab Can Dilute Stronger Research And Work Content

- **Issue ID:** IMP-018
- **Priority:** P2
- **Batch:** E
- **Files likely affected:** `components/AlphaLabSection.tsx`, `app/lab/page.tsx`, `data/lab.ts`
- **Dependencies:** Final evidence and identity decisions from Batches A and B.
- **Required change:** Tighten Alpha Lab copy and link it to concrete research/project evidence; keep it framed as a personal research platform.
- **Implementation agent:** Poolside M1
- **Review agent:** GPT-5.5
- **Acceptance criteria:** Alpha Lab reads as a personal research platform, not a company; it links to concrete research/project evidence; it does not compete with flagship Work content.
- **Required validation:** GPT-5.5 recruiter clarity review; Gemini verifies any linked evidence; run `npm run typecheck`.
- **Required screenshots:** Alpha Lab homepage section and lab page at 1440px, 768px, and 390px.
- **Rollback condition:** Roll back if the section becomes more confusing, implies a company/employer, or introduces unsupported claims.

## Batch E Review Flow

1. GPT-5.5 decides whether Batch E is necessary after earlier batches.
2. Poolside M1 implements only if approved by Orchestration.
3. Gemini 3.1 Pro verifies evidence links.
4. GPT-5.5 performs final recruiter review.
