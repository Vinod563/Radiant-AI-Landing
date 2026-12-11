# Radiant AI: CX Maturity Assessment, Practitioner track update

This release moves the **Practitioner track** of the CX Maturity Assessment to the version 2.0 questions. The Executive track already moved in the previous release (2026-12-11, "CX Maturity Assessment v2.0 update"), which is live.

**It is a website-only release.** Nothing changes on the email backend, the database, the Apache config or the homepage. You only upload new website files, the same way as last time.

| Read next | |
|---|---|
| `CHANGE_SUMMARY.md` | What changed since the previous release, in plain terms |
| `FILE_MANIFEST.md` | Exactly which files to add or replace |
| `DEPLOYMENT_CHECKLIST.md` | Before, during and after go-live checks |
| `6-qa/` | Our test run: results, screenshots, sample PDF reports |

---

## 1. Before you start: confirm what is live

This package is built on top of the **previous release** (`radiant-cx-assessment-update-2026-12-11.zip` / `radiant-server-upload-2026-12-11.zip`).

Check the live site before deploying. Open `/assessment/cx` in a private window, choose **Executive**, and start the assessment:

| What you see on the live site | What to do |
|---|---|
| The answers have **no numbers** and the last option is **"Don't know"** | The previous release is live. Follow this README as written. |
| The answers show numbers 1 to 5 and there is no "Don't know" | The previous release is not live. **Stop and contact the project owner.** |
| The live homepage has a **Leadership** section, or other content not described in either release | Production is newer than our baseline. **Stop and contact the project owner.** Deploying this build would remove that content. |

## 2. How the app is built (same as last time)

The assessments are part of a **React single-page app** compiled to static files (`1-frontend/dist`). Scoring and the PDF report are produced in the visitor's browser. The server receives the finished PDF at `POST /api/assessment-report` and emails it. This release changes only the browser side, so the email backend that is already running stays exactly as it is.

## 3. Deploy the website files

1. **Back up** the app's current web root (`index.html`, `assets/` and everything else).
2. Upload **the whole contents** of `1-frontend/dist/` to that web root.
   - `index.html` **must** be replaced. It points to the new files.
   - `assets/` gains 10 new files (new names, listed in `FILE_MANIFEST.md`). **Do not delete the old `assets/` files for about a week.** Visitors who already have the page open still load them. Remove them after that.
   - Everything else in `dist` is identical to what is live. Overwriting it is harmless.
   - `dist` contains no `.htaccess`, so server config is not touched.
3. **No Apache change, no restart** of the Node API, no `.env` change and no database change.

`radiant-server-upload-2026-12-11-practitioner.zip` holds the same website files in a `public_html/` folder, like last time's upload zip.

## 4. Verify

Work through `DEPLOYMENT_CHECKLIST.md`, on staging first if you have it, then on production. The email check sends real emails to the CX recipients (lam.huynh@ and elizabeth.holland@ by BCC, plus the team list). Let them know a test is coming.

## 5. Rollback

Restore the backed-up `index.html`. If you kept the old `assets/` files (step 3.2), that alone fully restores the previous version. Nothing else needs to be undone.

## 6. Good to know

- **Tips no longer show sources.** The "Why this matters" tip under each CX question keeps its text, but the "Source: …" line and research links are removed on both tracks (see `CHANGE_SUMMARY.md` §C).

- **Saved progress is kept.** Visitors who are part-way through the CX assessment see "Welcome back" and continue:
  - **Executive:** exactly where they left off, with all their answers.
  - **Practitioner:** their answers to the questions that carry over are kept, and they continue from the first question they haven't answered yet (usually the new question 6). Answers to the two retired questions are dropped. They can press **Back** to review the carried answers.
- **PDF file name** now names the track: `CX-Maturity-Assessment-Practitioner-<company>.pdf` or `…-Executive-<company>.pdf`. It used to say "Executive" for everyone. The email backend accepts any `.pdf` name, so no server change is needed.
- **Third-party tags.** The page still loads Google Tag Manager `GTM-KNXCSW5Q`. One tag in it rejects non-production domains with HTTP 400. That's harmless, but expect it in staging browser consoles.

## 7. Rebuilding from source (optional)

`1-frontend/dist` was built with Node 26 and the repo's `package-lock.json`. Dependencies are unchanged since `614ad16`. We rebuilt from these steps on a clean checkout and got byte-identical output.

```bash
git checkout 614ad16
git apply 4-source/release-vs-2026-08-12-baseline.patch   # everything up to and including this release
cd outputs/ai-landing-v1 && npm ci && npm run build      # -> dist/
```

For code review, `4-source/release-vs-2026-12-11-release.patch` contains only this release's changes (6 source files) on top of the previous release. `4-source/changed-files/` holds the full text of those 6 files.

Note: the "everything" patch in the previous package (`radiant-cx-assessment-update-2026-12-11/4-source/release-vs-2026-08-12-baseline.patch`) left out a few files that release added, so on its own it did not rebuild. The built website in that package was correct. The patch in this package is complete.
