# 07 Batch B - Recruiter Clarity And Project Content

Batch B strengthens claims, project evidence, and contribution clarity. Poolside M1 owns all repository implementation and content insertion. GPT-5.5 and Gemini 3.1 Pro review only.

## Batch Gate

- Start only after Batch A passes.
- Do not invent results, metrics, reports, responsibilities, or team context.
- If evidence is unavailable, use conservative wording or mark proof as pending.

## IMP-005 - Project Evidence Is Thin Or Uneven

- **Issue ID:** IMP-005
- **Priority:** P1
- **Batch:** B
- **Files likely affected:** `data/projects.ts`, `components/ProjectExplorer.tsx`, `components/ProjectDetailContent.tsx`, project image/report assets under `public/`
- **Dependencies:** Available project materials: photos, diagrams, reports, logs, waveforms, repos, demo videos.
- **Required change:** Surface only real project evidence in cards and case studies; add support for photos, waveforms, reports, and evidence items; clearly label missing or pending evidence.
- **Implementation agent:** Poolside M1
- **Review agent:** Gemini 3.1 Pro
- **Acceptance criteria:** Each flagship project has visible evidence or an explicit evidence-pending status; no placeholder is presented as proof; evidence links open correctly.
- **Required validation:** Gemini compares project evidence against available materials, CV, and GitHub; HY3 checks links and asset loading if requested by orchestration; run `npm run typecheck`.
- **Required screenshots:** Project grid at 1440px, 768px, and 390px; each flagship project case study evidence section at 1440px and 390px.
- **Rollback condition:** Roll back if evidence is misleading, broken, visually hidden, or inconsistent with project claims.

## IMP-006 - Hero And About Claims Need Factual Support

- **Issue ID:** IMP-006
- **Priority:** P1
- **Batch:** B
- **Files likely affected:** `components/Hero.tsx`, `components/AboutSection.tsx`, `data/projects.ts`
- **Dependencies:** CV, verified project list, and target-role priority.
- **Required change:** Keep the current value proposition, but soften or evidence-link stats and broad claims such as years, number of projects, mastered domains, and industry experience.
- **Implementation agent:** Poolside M1
- **Review agent:** GPT-5.5
- **Acceptance criteria:** Every visible hero/About claim is either supported by CV/project data or reworded conservatively; no unsupported experience claim remains.
- **Required validation:** GPT-5.5 factual consistency review; Gemini cross-checks against CV/GitHub if materials are available; run `npm run typecheck`.
- **Required screenshots:** Hero and About sections at 1440px, 768px, and 390px.
- **Rollback condition:** Roll back if copy becomes vague, less aligned with target roles, or introduces unsupported claims.

## IMP-007 - Personal Contribution Is Not Explicit Enough

- **Issue ID:** IMP-007
- **Priority:** P1
- **Batch:** B
- **Files likely affected:** `data/projects.ts`, `components/ProjectDetailContent.tsx`
- **Dependencies:** Personal/team/coursework/planned-work truth for each project.
- **Required change:** Add explicit "My contribution" language to each case study and distinguish personal work from team, coursework, research, and planned work.
- **Implementation agent:** Poolside M1
- **Review agent:** GPT-5.5
- **Acceptance criteria:** Each case study states personal contribution; future work is not framed as completed work; team/coursework boundaries are clear.
- **Required validation:** GPT-5.5 recruiter review; Gemini evidence comparison against CV/GitHub/materials; run `npm run typecheck`.
- **Required screenshots:** Top and contribution sections of each flagship case study at 1440px and 390px.
- **Rollback condition:** Roll back if contribution wording overclaims ownership or makes completed work ambiguous.

## IMP-008 - Edge AI Pending Report Weakens Credibility

- **Issue ID:** IMP-008
- **Priority:** P1
- **Batch:** B
- **Files likely affected:** `data/projects.ts`, Edge AI case-study rendering
- **Dependencies:** Actual Quantization Report if available.
- **Required change:** Link the real Quantization Report or remove/de-emphasize the pending artifact until it is ready.
- **Implementation agent:** Poolside M1
- **Review agent:** Gemini 3.1 Pro
- **Acceptance criteria:** No prominent pending artifact appears unless a real report exists; Edge AI proof status matches available evidence.
- **Required validation:** Gemini verifies report/evidence status; run `npm run typecheck`; manually check Edge AI artifact links.
- **Required screenshots:** Edge AI project card and artifact/evidence section at 1440px and 390px.
- **Rollback condition:** Roll back if a broken report link appears or if the project becomes misleading about proof quality.

## Batch B Review Flow

1. Gemini 3.1 Pro reviews available CV, GitHub, reports, screenshots, and demos before implementation starts.
2. Poolside M1 inserts only verified or conservatively framed content.
3. GPT-5.5 performs final recruiter copy review.
4. Orchestration rejects any unsupported claims before Batch C starts.
