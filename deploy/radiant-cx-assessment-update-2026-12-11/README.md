# Radiant AI: CX Maturity Assessment v2.0 update (2026-12-11)

This release updates the **CX Maturity Assessment** to version 2.0: new questions, new scoring rules, a redesigned results page and a revised PDF report.

**It is a website-only release.** Nothing changes on the email backend, the database, the Apache config or the homepage. You only upload new website files.

| Read next | |
|---|---|
| `CHANGE_SUMMARY.md` | What changed since the 2026-11-12 release, in plain terms |
| `FILE_MANIFEST.md` | Exactly which files to add or replace |
| `DEPLOYMENT_CHECKLIST.md` | Before, during and after go-live checks |
| `6-qa/` | Our test run: results, screenshots, sample PDF reports |

---

## 1. Before you start: confirm what is live

This package is built on top of the **2026-11-12 release** (`radiant-assessments-deploy-2026-11-12.zip`, the one with the "Lead With Experience" hero card and the AI/CX email routing).

Check the live site before deploying:

| What you see on the live site | What to do |
|---|---|
| The homepage hero has a third card, **"Lead With Experience"**, and the header button reads **"Assess Your AI and CX Readiness"** | The 2026-11-12 release is live. Follow this README as written. |
| Neither of those is on the live site | The 2026-11-12 release was never deployed. **Stop and contact the project owner.** This website build already includes everything from 2026-11-12, but the email backend step from that release (its README §3, Option A or B) would also be needed, or the CX report email will go to the old recipients. |
| The live homepage has a **Leadership** section, or other content not described in either release | Production is newer than our baseline. **Stop and contact the project owner.** Deploying this build would remove that content. |

## 2. How the app is built (same as last time)

The assessments are part of a **React single-page app** compiled to static files (`1-frontend/dist`). Scoring and the PDF report are produced in the visitor's browser. The server receives the finished PDF at `POST /api/assessment-report` and emails it. This release changes only the browser side, so the email backend that is already running (Node, or the PHP replacement) stays exactly as it is.

## 3. Deploy the website files

1. **Back up** the app's current web root (`index.html`, `assets/` and everything else).
2. Upload **the whole contents** of `1-frontend/dist/` to that web root.
   - `index.html` **must** be replaced. It points to the new files.
   - `assets/` gains 10 new files (new names, listed in `FILE_MANIFEST.md`). **Do not delete the old `assets/` files for about a week.** Visitors who already have the page open still load them. Remove them after that.
   - Images, logos, the video and other files are identical to what is live. Overwriting them is harmless.
   - `dist` contains no `.htaccess`, so server config is not touched.
3. **No Apache change.** The rewrite rules from the 2026-11-12 release already cover the new pages.
4. **No restart** of the Node API, no `.env` change and no database change.

## 4. Verify

Work through `DEPLOYMENT_CHECKLIST.md`, on staging first if you have it, then on production. The email checks send real emails to the CX recipients (lam.huynh@ and elizabeth.holland@ by BCC, plus the team list). Let them know a test is coming.

## 5. Rollback

Restore the backed-up `index.html`. If you kept the old `assets/` files (step 3.2), that alone fully restores the previous version. Nothing else needs to be undone.

## 6. Good to know

- **Saved progress resets for the CX assessment.** Visitors who started the CX assessment on the old version and left half-way will start again from question 1. This is intentional: the old saved answers don't match the new questions. The AI assessment's saved progress is not affected.
- **Practitioner track.** The Practitioner questions are still the version 1 questions, with the new answer format (no visible scores, a "Don't know" option) and the new results rules. The version 2 Practitioner questions are a later release.
- **Third-party tags.** The page still loads Google Tag Manager `GTM-KNXCSW5Q`. One tag in it rejects non-production domains with HTTP 400. That's harmless, but expect it in staging browser consoles.

## 7. Rebuilding from source (optional)

`1-frontend/dist` was built with Node 26 and the repo's `package-lock.json`. Dependencies are unchanged since `614ad16`.

```bash
git checkout 614ad16
git apply 4-source/release-vs-2026-08-12-baseline.patch   # everything up to and including this release
cd outputs/ai-landing-v1 && npm ci && npm run build      # -> dist/
```

For code review, `4-source/release-vs-2026-11-12-release.patch` contains only this release's changes (13 source files). It applies on top of the 2026-11-12 release source. `4-source/changed-files/` holds the full text of those 13 files.
