# 06 Batch A - Critical Trust, Functionality, And Security

Batch A resolves P0 issues before any recruiter-facing refinement. Poolside M1 owns all repository implementation. Other agents review only.

## Batch Gate

- Do not begin Batch B until this batch passes HY3 technical review and GPT-5.5 deployment approval.
- Do not edit project content or responsive layouts in this batch except where required by these P0 issues.

## IMP-001 - Resume Link Points To An Unusable CV

- **Issue ID:** IMP-001
- **Priority:** P0
- **Batch:** A
- **Files likely affected:** `public/resume.pdf`, `package.json`, `components/Navigation.tsx`, `components/Hero.tsx`, `components/ContactCTA.tsx`, `app/contact/page.tsx`, `components/Footer.tsx`
- **Dependencies:** User must supply the final real CV PDF before the final validation gate.
- **Required change:** Replace the current tiny PDF with a valid resume, add a build-time resume size check, and add `download` to every resume link.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** `public/resume.pdf` is a valid PDF larger than 10KB; all resume links resolve; `npm run build` fails with a clear message if the resume is missing or too small.
- **Required validation:** Check file size and MIME behavior; run `npm run typecheck`; run `npm run build` on Node `>=20.9.0`; manually click all resume links.
- **Required screenshots:** Navigation resume link, hero CTA area, contact CTA, contact page resume link, footer resume link at 1440px and 390px.
- **Rollback condition:** Roll back if the build check blocks a valid PDF, if any resume route returns 404, or if resume link styling regresses.

## IMP-002 - Build Runtime And Repository Hygiene Are Not Reliable

- **Issue ID:** IMP-002
- **Priority:** P0
- **Batch:** A
- **Files likely affected:** `.gitignore`, `.nvmrc`, `package.json`, repository tracked/generated artifacts
- **Dependencies:** Node `>=20.9.0` must be available locally or on the build host.
- **Required change:** Pin Node `>=20.9.0`, add `.nvmrc`, add `.gitignore`, and remove generated artifacts from tracking without deleting the user's working source changes.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** `node -v` is compatible on the build host; `npm run build` starts on Node `>=20.9.0`; `.next`, `node_modules`, local env files, and TypeScript build info are ignored; `git status` no longer shows `.next` artifacts.
- **Required validation:** Run `git status --short`; run `npm run typecheck`; run `npm run build` on Node `>=20.9.0`; confirm generated artifacts are not staged.
- **Required screenshots:** None required for this issue.
- **Rollback condition:** Roll back if source files are removed, if user changes are lost, or if `.gitignore` hides files that should remain trackable.

## IMP-003 - Contact Form Lacks Basic Anti-Spam And Request Protection

- **Issue ID:** IMP-003
- **Priority:** P0
- **Batch:** A
- **Files likely affected:** `app/api/contact/route.ts`, `app/contact/page.tsx`
- **Dependencies:** Existing contact form validation must remain functional; no new service dependency is approved.
- **Required change:** Add honeypot handling, request body-size guard, JSON parse guard, and lightweight IP rate limiting.
- **Implementation agent:** Poolside M1
- **Review agent:** HY3
- **Acceptance criteria:** A filled honeypot returns HTTP 200 without sending email; rapid repeated submissions hit HTTP 429; valid submissions still validate and send or log through the existing Resend path; invalid form data still returns structured validation errors.
- **Required validation:** API tests or manual POST checks for valid submit, invalid submit, malformed JSON, oversized body, honeypot, and rate limit; run `npm run typecheck`.
- **Required screenshots:** Contact form idle, validation error, loading state, and success/error state at 1440px and 390px.
- **Rollback condition:** Roll back if normal submissions fail, validation messages disappear, or the rate limiter blocks first legitimate submissions.

## IMP-004 - Alpha Science Lab Identity Is Ambiguous

- **Issue ID:** IMP-004
- **Priority:** P0
- **Batch:** A
- **Files likely affected:** `app/layout.tsx`, `components/AlphaLabSection.tsx`, contact/lab copy if needed
- **Dependencies:** Final wording should remain consistent with the personal-lab positioning already visible in the UI.
- **Required change:** Remove or reframe JSON-LD affiliation so the site does not imply Alpha Science Lab is an employer/company; keep visible copy clear that it is a personal lab brand.
- **Implementation agent:** Poolside M1
- **Review agent:** GPT-5.5
- **Acceptance criteria:** JSON-LD does not represent Alpha Science Lab as an employer/company; visible copy consistently says it is a personal research/lab platform; no new unsupported organization claim is introduced.
- **Required validation:** Inspect rendered structured data; run `npm run typecheck`; GPT-5.5 final recruiter review confirms identity clarity.
- **Required screenshots:** Alpha Lab homepage section, lab page if present, and contact CTA at 1440px and 390px.
- **Rollback condition:** Roll back if structured data becomes invalid, if Alpha Science Lab identity becomes more confusing, or if recruiter-facing copy contradicts itself.

## Batch A Review Flow

1. Poolside M1 implements all Batch A changes.
2. HY3 verifies technical acceptance criteria for IMP-001, IMP-002, and IMP-003.
3. GPT-5.5 verifies recruiter trust and identity consistency for IMP-004 and gives deployment approval for the batch.
4. Orchestration confirms no non-Batch-A source changes are mixed into the batch.
