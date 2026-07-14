# 32 Final Release Decision

**Reviewer:** GPT-5.5 final recruiter review  
**Date:** 2026-07-15  
**Decision:** NOT APPROVED FOR DEPLOYMENT YET  
**Release state:** Strong portfolio candidate, blocked by release gates.

## Attachments Reviewed

| Attachment | Status |
|---|---|
| Final preview URL | Not supplied in the local release packet. Production domain is configured as `https://monjurul.dev`, but no final preview URL was verified. |
| Final repository | Reviewed through local repository state and final implementation reports. |
| CV | `public/resume.pdf` reviewed; current file is a 248-byte stub and not a usable CV. |
| Target roles | Embedded systems, robotics, and software internships; portfolio also emphasizes FPGA/RTL and edge AI systems. |
| Approved backlog | `APPROVED_BACKLOG.md` reviewed. |
| Final changelog | `27_FINAL_CHANGELOG.md` reviewed. |
| Final QA report | `28_FINAL_QA_REPORT.md` reviewed. |
| HY3 final review | `30_FINAL_TECH_REVIEW.md` reviewed. |
| MiMo final review | `31_FINAL_VISUAL_REVIEW.md` reviewed. |
| Unresolved issues | `29_UNRESOLVED_ISSUES.md` reviewed. |

## Release Gate Decision

| Deployment requirement | Result | Evidence |
|---|---|---|
| GPT-5.5 approval | Not approved | Recruiter-facing CV path is broken and final visual/technical approvals are conditional. |
| HY3 technical approval | Conditional only | HY3 marked the portfolio "approved with minor fixes"; lint is not runnable, resume is a stub, external evidence links need verification, and some SEO/accessibility gaps remain. |
| MiMo visual approval | Conditional only | MiMo marked the portfolio "approved with minor fixes"; tablet/mobile screenshots and touch-target verification remain pending. |
| No P0 issues | Failed | `IMP-001` / `RESUME-01`: `public/resume.pdf` is still a 248-byte stub. |
| No deployment blockers | Failed | CV replacement, final clean build gate, lint status, responsive screenshots, and release preview verification remain unresolved. |
| Successful production build | Not fully satisfied | Next production compile passed in prior QA, but the resume check fails and unresolved issues note a `--noResumeCheck` workaround. The release build must pass without bypassing the CV gate. |

**Final deployment decision:** Do not deploy publicly until the blocking release gates are cleared.

## Role-Based Review

### Recruiter View

The portfolio now communicates a clearer engineering identity than the baseline: FPGA/RTL, embedded systems, robotics, and edge AI are visible quickly, and the project-first structure helps scanning. The strongest recruiter improvements are the clearer project ordering, stronger CTAs, more explicit evidence framing, and improved contact paths.

The release cannot be approved from a recruiter perspective because the resume download is currently unusable. A broken CV is a major trust problem and interrupts the primary hiring workflow.

### Engineering Manager View

The project presentation is credible in direction: it emphasizes systems work, tradeoffs, tools, implementation details, and evidence. The portfolio is better aligned with technical internships and early engineering roles than it was at baseline.

Approval is withheld because some evidence paths and final validation are not yet complete. The manager view needs the CV, GitHub evidence, project artifacts, and case-study claims to line up cleanly before the site is treated as production ready.

### Technical Interviewer View

The portfolio provides enough technical depth to start a useful interview conversation around RTL, embedded development, robotics systems, and edge deployment. The personal contribution language is improved and should help interviewers separate individual work from team or coursework context.

Remaining concerns are evidence reliability and final technical hygiene: lint is not runnable, no automated test layer exists, some accessibility fixes remain, and unresolved evidence links may weaken technical credibility.

### Hiring Manager View

The portfolio is close to deployable and likely stronger than the original version. It presents a coherent candidate signal for embedded, robotics, FPGA/RTL, and software-adjacent roles.

The hiring-manager decision is still "hold" because the public release would expose a broken resume link and conditional approvals. Those issues are small in implementation effort but large in perceived professionalism.

## Scorecard

Scores are from 1 to 10 and reflect the current release candidate, including unresolved blockers.

| Category | Score | Rationale |
|---|---:|---|
| Professional identity | 8 | Clearer systems-engineering identity with FPGA/RTL, embedded, robotics, and edge AI emphasis. |
| Target-role alignment | 8 | Strong alignment with embedded and robotics internships; also credible for software roles with systems focus. |
| Hero section | 8 | Role signal and CTAs are improved; visual presence is strong at desktop/tablet after current source check. |
| Project selection | 8 | Flagship projects are relevant and technically differentiated. |
| Project credibility | 7 | Evidence framing improved, but unresolved evidence-link and CV issues reduce confidence. |
| Personal contribution | 8 | Better separation of personal contribution from team/coursework context. |
| Technical depth | 8 | Strong technical subject matter across RTL, embedded, edge AI, and systems integration. |
| Engineering evidence | 7 | Better evidence structure, but not all evidence paths are verified and some proof remains partial. |
| CV consistency | 2 | Current resume file is a 248-byte stub, so consistency cannot be trusted. |
| GitHub consistency | 6 | GitHub paths are present, but HY3 reports some external evidence repos as 404 or needing verification. |
| Navigation | 8 | Clear major routes, resume/contact access, and improved mobile menu behavior. |
| Mobile usability | 7 | QA reports stable breakpoints, but MiMo still requires tablet/mobile screenshots and touch-target verification. |
| Accessibility | 7 | Good baseline features exist; remaining issues include heading structure/nesting/focus and touch-target checks. |
| Performance | 7 | Static generation and `next/image` improvements are positive; no Lighthouse measurement was captured. |
| SEO | 7 | Metadata improved, but HY3 flagged missing OG image coverage on some routes and canonical gaps. |
| Contact clarity | 8 | Contact paths are clear and contact form protection improved. |
| Recruiter confidence | 6 | Content direction is strong, but the broken CV and conditional approvals prevent release confidence. |

## Blocking Issues Before Deployment

| ID | Priority | Blocker | Required resolution |
|---|---|---|---|
| REL-001 | P0 | `public/resume.pdf` is a 248-byte stub. | Replace it with the real CV PDF, confirm it is larger than 10KB, and verify every resume/download link. |
| REL-002 | P0 | Full release build gate is not clean while resume check fails. | Run the production build without `--noResumeCheck` or any workaround and confirm the resume gate passes. |
| REL-003 | P1 | Lint is not runnable. | Fix or replace the broken lint command/config so `npm run lint` produces a meaningful pass/fail result. |
| REL-004 | P1 | Final preview URL was not supplied or verified. | Provide and review the final deployed preview URL before approval. |
| REL-005 | P1 | Tablet and mobile visual verification are incomplete. | Capture and review required screenshots at 768px and 390px, including home, work, project detail, contact, and mobile menu. |
| REL-006 | P1 | Some evidence/GitHub links may be broken. | Verify every public GitHub, artifact, report, demo, and evidence link; remove or relabel anything that is not live. |
| REL-007 | P1 | Final repository hygiene is not confirmed. | Confirm `.next`, `node_modules`, local env files, and generated artifacts are ignored and not part of the release commit. |

## Non-Blocking But Recommended

| ID | Priority | Issue | Recommended action |
|---|---|---|---|
| REL-008 | P2 | No automated test layer. | Add route/metadata/contact smoke tests when time allows. |
| REL-009 | P2 | npm audit reports vulnerabilities. | Run `npm audit` and remediate practical dependency issues before or shortly after release. |
| REL-010 | P2 | Accessibility polish remains. | Resolve button/heading nesting, mobile-menu focus, hidden-nav tab order, and remaining touch-target checks. |
| REL-011 | P2 | SEO polish remains. | Add missing canonical URLs and verify OG/Twitter images on all major routes. |

## Approval Conditions

Deployment can be approved only after all of the following are true:

1. `public/resume.pdf` is replaced with the real CV and passes the size/validity check.
2. `npm run build` passes without bypasses and without the resume gate failing.
3. `npm run typecheck` passes.
4. Lint is either fixed and passing, or a documented replacement validation is approved by HY3.
5. HY3 upgrades technical status from conditional to approved.
6. MiMo verifies tablet/mobile screenshots and upgrades visual status from conditional to approved.
7. All public links resolve, including resume, GitHub, LinkedIn, email, project repositories, reports, and demos.
8. Final preview URL is reviewed in browser-sized desktop, tablet, and mobile contexts.
9. No P0 issues remain.
10. No deployment blockers remain.

## Rejected Release Recommendations

| Recommendation | Decision | Reason |
|---|---|---|
| Deploy with the stub resume and replace it later. | Reject | CV access is a primary recruiter path and the stub is a major trust failure. |
| Treat `--noResumeCheck` as acceptable for production. | Reject | The resume gate exists to prevent exactly this release failure. |
| Accept conditional HY3 and MiMo reviews as final approval. | Reject | The user's deployment policy requires actual approval, not conditional approval. |
| Ship without a final preview URL review. | Reject | The final public experience must be checked before deployment approval. |
| Ignore broken or unverified evidence links. | Reject | Evidence reliability is central to project credibility and target-role alignment. |
| Add new visual effects before deployment. | Reject | Optional polish should not delay blocker resolution or add risk. |

## Existing Strengths To Preserve

- Dark engineering visual identity with domain accent colors.
- Project-first structure and flagship case-study emphasis.
- FPGA/RTL, embedded systems, robotics, and edge AI positioning.
- Evidence-based capability framing rather than self-rated skill bars.
- Metric and artifact labels where they are supported by real evidence.
- Clear CTAs for projects, resume, contact, GitHub, and LinkedIn.
- Contact form validation, honeypot, rate limiting, and safe no-key fallback.
- `next/image` project-image optimization and stable image containers.
- Sitemap, robots, route metadata, and generated OG infrastructure.
- Accessibility foundations: skip link, ARIA labels, focus handling, and reduced-motion support.

## Final Decision

GPT-5.5 does not approve deployment yet.

The portfolio is close and the substantive direction is strong, but public release should wait until the CV, build gate, final visual screenshots, technical validation, and link verification are complete. Once those blockers are cleared, the portfolio should be re-submitted for one short final approval pass by GPT-5.5, HY3, and MiMo.
