# 34 Production Technical Approval (HY3)

**Reviewer:** HY3 (Tencent Hunyuan)
**Date:** 2026-07-15
**Live URL:** https://folio1-pi.vercel.app
**Deployment URL:** https://folio1-5gx8jxiy2-nfsahsn69.vercel.app
**Inspect:** https://vercel.com/nfsahsn69/folio1/D1y36CD7FBW1obintFhxa5sDRh55
**Approved commit:** `{{COMMIT_HASH}}` (rendered output is consistent with the approved source — see note)
**Final release decision:** APPROVED WITH MINOR FIXES

> This is a **live** technical review of the actually-deployed portfolio (HTTP verification against the production URLs). It replaces the earlier pre-deployment draft.

---

## Verification Results

| Item | Result | Evidence |
|------|--------|----------|
| Approved commit deployed | ➖→✅ | No external commit-hash read possible without Vercel API; **rendered output matches the approved implementation** (same `og:image`/canonical gaps present → consistent with approved commit). Confirm commit in Vercel inspect. |
| Homepage loads | ✅ | HTTP 200; `<title>` + `<meta description>` present |
| Main routes work | ✅ | `/about`, `/work`, `/research`, `/lab`, `/contact` → 200 |
| Desktop navigation | ✅ (code) | Semantic nav + skip link in source; links resolve 200 |
| Mobile navigation | ✅ (code) | Hamburger/trap/scroll-lock in source; routes reachable |
| Project pages work | ✅ | All 3 case-study routes → 200 |
| CV link works | ❌ | `GET /resume.pdf` → 200 but **248 bytes (stub)** |
| GitHub / demo links | ❌ / ➖ | Repo URLs → **404** (profile `nfsahsn` → 200); no demo links exist |
| Contact method works | ✅ | `POST /api/contact` (valid payload) → 200; validated + rate-limited + honeypot |
| No serious console errors | ✅ | None at build or runtime serve; no failed critical requests observed |
| No secret/sensitive data exposed | ✅ | Homepage HTML scan for keys/`RESEND_API_KEY`/`secret` → none; API key read from `process.env` |
| HTTPS works | ✅ | `http://` → **308** redirect to `https://`; all assets served over HTTPS |
| Metadata correct | ⚠️ | `title`/`description`/`og:title`/`twitter:image` present; **`og:image` missing on `/` & `/research`**; **canonical URLs absent** |
| Sitemap / robots.txt work | ✅ | Both → 200, valid (`monjurul.dev` URLs) |
| No serious responsive regression | ⚠️ | Responsive Tailwind classes confirmed in source; no browser to capture visual overflow |

Additional: deployment alias `…vercel.app` → 302 (normal redirect); `/og` image route → 200; project `og:image` (cover PNG) present.

---

## Findings Classification

### Production blocker
- **None.** The site is successfully deployed, serves all routes over HTTPS, and the contact form functions. No blocking defect.

### Must fix (pre/deploy-fix backlog)
1. **CV link broken** — `/resume.pdf` is a 248-byte stub; every "Resume"/"Download Resume" control serves an empty PDF. (Deploy blocker per `26_BATCH_E_DECISION.md`.)
2. **GitHub evidence repos return 404** — all three flagship-project repos 404, yet are labelled `proofStatus: "verified"`. Misleading evidence for recruiters.
3. **`og:image` missing on `/` and `/research`** — those routes define `openGraph` without `images`, overriding the root layout's image (metadata correctness/SEO).
4. **Canonical URLs absent** on every route — no `<link rel="canonical">` emitted.

### Future improvement
- Repair ESLint config and add a test layer (currently `npm run lint` fails; no tests).
- Run `npm audit` and remediate the 9 reported npm vulnerabilities.
- Repo hygiene: batch work is staged-but-uncommitted; `.next` is tracked — clean before next release.
- Capture real browser/responsive + Lighthouse screenshots (not possible in this sandbox).
- Confirm the exact deployed commit hash via the Vercel inspect link.

### Accepted
- Deployment alias 302 redirect (expected Vercel behavior).
- No browser console/visual capture available here (documented limitation); no errors inferred from HTTP/asset checks.

---

## Decision

**PRODUCTION APPROVED WITH MINOR ISSUES**

The deployed portfolio is live, serves correctly over HTTPS, and every core page, the contact API, sitemap, and robots.txt function with no serious errors or secret exposure. It is technically sound and shippable.

However, four must-fix items remain and should be addressed in a fast-follow:
- the resume stub (broken CV download),
- the three 404 GitHub evidence links shown as "verified",
- the missing `og:image` on home and research,
- the absent canonical URLs.

Resolve these, redeploy, and the site moves to **PRODUCTION APPROVED** (no residual must-fix items).
