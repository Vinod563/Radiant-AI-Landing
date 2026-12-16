# Radiant AI: CX Maturity Assessment, complete update (2026-12-11)

**For:** Mallikarjun (deployment)
**What it is:** one package with **every CX Maturity Assessment change made since the 2026-11-12 release**: Executive track v2.0, Practitioner track v2.0, the results page, Scores by Dimension, the PDF report and the report email.

**Use this package only.** It replaces the two earlier packages dated 2026-12-11 (`radiant-cx-assessment-update-2026-12-11` and `radiant-cx-practitioner-update-2026-12-11`). It contains everything in both, so you don't need to deploy either of them first. The website files here are byte-identical to the second of those packages.

**It is a website-only release.** You upload new static website files. No PHP code, email backend, `.env`/`config.php`, Apache configuration or database changes.

| Read next | |
|---|---|
| `CHANGE_SUMMARY.md` | What changed for users, in plain terms |
| `FILE_MANIFEST.md` | Exactly which files go where, and what not to deploy |
| `DEPLOYMENT_CHECKLIST.md` | Tick-list: before, during and after go-live |
| `6-qa/` | Our test run, screenshots and sample PDF reports |

---

## 1. How the app works (30 seconds)

The assessments are part of a **React single-page app compiled to static files** (`1-frontend/dist`: `index.html` plus `assets/`, images and so on). Apache serves them as plain files.

- Questions, scoring, the results page and the **PDF report are all produced in the visitor's browser** from the JavaScript in `assets/`.
- The server receives the finished PDF at **`POST /api/assessment-report`** and emails it. That endpoint is either the Node API (`radiant-chat-api`) or the PHP mailer (`api/assessment-report.php`), whichever you set up in the 2026-11-12 release. **It does not change in this release.**
- **No database is used** by the assessments. Nothing is stored; a submission exists only as the emails. See `5-database/README.md`.

So everything in this release is inside `index.html` and `assets/`.

## 2. Step 1: confirm what is live (5 minutes)

Open the live site in a **private/incognito** window.

| What you see on the live site | What it means | What to do |
|---|---|---|
| Homepage hero has a **"Lead With Experience"** card, and the header button reads **"Assess Your AI and CX Readiness"** | The 2026-11-12 release (or later) is live | Continue. It doesn't matter whether either 2026-12-11 package was also deployed: the steps are the same. |
| Neither of those is on the live site | The 2026-11-12 release was never deployed | **Stop and contact the project owner.** That release also had a one-time email backend step, which isn't repeated here. |
| The homepage has a **"Leadership"** section, or anything not described in these release notes | Production has newer work than this package | **Stop and contact the project owner.** Uploading this build would remove that content. |

Optional: to see which CX version is live, open `/assessment/cx`, pick **Practitioner** and start. **12** questions with **1–5 numbers** on the answers = the 2026-11-12 version. **13** questions, no numbers, a "Don't know" option = this package is already live.

## 3. Step 2: back up (5 minutes)

1. Back up the app's whole web root: `index.html`, `assets/`, `images/`, `logos/` and everything else in it. For example:
   ```bash
   cd /path/to/app/webroot
   tar czf ~/radiant-app-backup-$(date +%Y%m%d-%H%M).tgz .
   ```
2. Check that `.htaccess` (and `api/assessment-report.php`, if you use the PHP mailer) are in the backup. You won't change them, but it's good to have them.
3. Tell the CX email recipients that test emails are coming (list in `DEPLOYMENT_CHECKLIST.md` §A).

## 4. Step 3: upload the website files (10 minutes)

1. Upload **the whole contents** of `1-frontend/dist/` into the app's web root, overwriting files with the same name.
   - Or unzip `radiant-server-upload-cx-full-2026-12-11.zip`, which has the same files in a `public_html/` folder.
   - **`index.html` must be replaced.** It is what points browsers to the new files.
   - `assets/` gains **10 new files** (listed in `FILE_MANIFEST.md`). **Do not delete the old `assets/` files yet.** Visitors who have the page open still load them. Remove the unused ones after about a week.
   - Images, logos, the video and other files are identical to the 2026-11-12 release. Overwriting them is harmless.
2. **Do not** upload or overwrite: `.htaccess`, `api/`, `config.php`, `.env`, or anything outside the app's web root. `dist` contains none of these, so a plain upload of `dist` won't touch them.
3. File permissions: the same as the existing files (typically `644` for files and `755` for folders, readable by the Apache user). For example:
   ```bash
   find /path/to/app/webroot -type d -exec chmod 755 {} \; && find /path/to/app/webroot -type f -name '*.js' -exec chmod 644 {} \;
   ```
4. **No restart needed.** Apache, PHP-FPM and the Node API keep running as they are.
5. **If there's a CDN or cache in front of the site** (Cloudflare, Varnish and so on): purge `/index.html` and `/`. The new `assets/` files have new names, so they don't need purging.

### Apache: nothing to change (check it's in place)
The 2026-11-12 release set up these rules. They're repeated in `1-frontend/apache/htaccess.reference` for comparison. **Merge, never overwrite.** Make sure the live config still has:
- SPA fallback: `/assessment`, `/assessment/cx`, `/assessment/ai` and `/chat` serve `index.html`
- `/api/assessment-report` reaches the email backend (Node proxy, Option A, or the PHP rewrite to `api/assessment-report.php`, Option B)
- `index.html` sent with `Cache-Control: no-cache` (strongly recommended, so browsers pick up new releases)

We tested these exact rules on Apache 2.4 with this build (§7).

## 5. Step 4: verify (20–30 minutes)

Work through `DEPLOYMENT_CHECKLIST.md` §C–F: on staging first if you have it, then on production straight after go-live. Most important:

1. `/assessment/cx` → **Executive**: 13 questions, no numbers on answers, "Don't know" last, last question "Results Check".
2. Same for **Practitioner**: 13 questions; question 6 reads "Can you see where customers will hit friction before they report it?"
3. Finish one of each → results page shows the stage, **Scores by Dimension** (four bars) and a **Results Check** card.
4. "Get full report" → submit with an inbox you control → the email arrives with the PDF `CX-Maturity-Assessment-Practitioner-<company>.pdf` (or `-Executive-`), and its "Dimension by dimension" page reads like `6-qa/sample-reports/*-p5.png`.
5. The team email ("New CX Maturity lead — <name>") reaches connect@ and hello@, with the CX CC list.
6. `/assessment/ai` and the homepage still behave as before.

## 6. Rollback (2 minutes)

Restore the backed-up `index.html`. Because the old `assets/` files were kept (§4.1), that alone fully restores the previous version. If needed, restore the full backup from §3. There is nothing else to undo: no backend, configuration or data changed.

## 7. What we tested

On the build machine, 2026-12-11, against **this exact `dist`**:
- Served by **Apache 2.4** using the package's `.htaccess` rules, with `/api` passed to the release's email API (Node) and a local test mail server that records messages and never sends anything out.
- **170 of 171 automated checks passed** (`6-qa/e2e-log.txt`). That's five complete submissions (CX Executive, CX Practitioner on desktop and mobile, AI on desktop and tablet), with every email checked for recipients, BCC, subject and PDF content. Also checked: saved progress from each older version, the chat-embedded assessment, and accessibility (WCAG 2.1 AA, 0 violations on every assessment screen).
- The one failure is the **homepage's** existing accessibility findings. They're identical to the 2026-11-12 build's, and the homepage isn't changed by this release.
- Routing: deep links return `index.html`, `index.html` is not cached, `assets/` is cached for a year, and unknown `/api/...` paths return a JSON 404 (not the website).

**Not tested by us: the PHP mailer itself.** We couldn't run PHP on the build machine. The request it receives is the same as before (same fields; PDF ≈ 390 KB against its 4 MB limit; file name within its 120-character limit), so no change is expected. **If production uses the PHP mailer, checklist §E (one real test submission) is the confirmation.**

## 8. Good to know

- **Saved progress.** If someone left the CX assessment half-way:
  - …on the **2026-11-12** version: they start again at question 1. That's intentional, because the old answers don't match the new questions.
  - …on a **2026-12-11** version: they see "Welcome back" and carry on. Executive answers are all kept. Practitioner answers to questions that carry over are kept, and they resume at the first unanswered question.
  - The AI assessment's saved progress is not affected.
- **What the email looks like.** The respondent gets the same short covering email as today, with the **new PDF report attached**. All report changes are in the PDF. The browser also sends a plain-HTML copy of the report (`emailHtml`, updated in this release), but neither email backend uses it, now or before. Don't expect the email body text to change.
- **Third-party tags.** The page loads Google Tag Manager `GTM-KNXCSW5Q` (unchanged). One tag in it returns HTTP 400 on non-production domains. That's harmless, but expect it in staging browser consoles.

## 9. Rebuilding from source (optional, for code review)

Built with Node 26 from the repo's `package-lock.json` (dependencies unchanged since `614ad16`). A clean rebuild reproduces `dist` byte for byte:
```bash
git checkout 614ad16
git apply 4-source/release-vs-2026-08-12-baseline.patch   # everything up to and including this release
cd outputs/ai-landing-v1 && npm ci && npm run build      # -> dist/
```
For review, `4-source/release-vs-2026-11-12-release.patch` contains **only** the changes since the 2026-11-12 release (13 source files, all front end). We applied it to the 2026-11-12 release source and it reproduced this release's source exactly. `4-source/changed-files/` holds the full text of those 13 files.
