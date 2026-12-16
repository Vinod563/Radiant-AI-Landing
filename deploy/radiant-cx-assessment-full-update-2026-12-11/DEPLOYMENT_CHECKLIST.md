# Deployment checklist

Run sections C–F on **staging first** (if available), then again on production right after go-live.

✅ = already verified by us on the build machine, against this exact build served by Apache 2.4 with the package's `.htaccess` rules and a local test mail server that sends nothing out (2026-12-11, `6-qa/`, 170 of 171 checks passed; the one exception is noted in F). These still need checking on your servers, because your server, email account and spam filters are not ours.

Use a **private/incognito window** for each check unless the step says otherwise.

## A. Before deploying
- [ ] README §2: the live site has the "Lead With Experience" hero card and **no** Leadership section
- [ ] Backup taken of the app's web root, including `.htaccess` (README §3)
- [ ] CX recipients told that test emails are coming: lam.huynh@, elizabeth.holland@, tushar.hande@, deena.bhattacharjee@, connect@, hello@ (all @radiant.digital)
- [ ] Optional, saved-progress test, part 1: in a **normal** window on the live site, open `/assessment/cx`, choose Practitioner, answer 5 questions, click **Save and exit**. Keep that browser for part 2.

## B. Deploy
- [ ] Contents of `1-frontend/dist/` uploaded; `index.html` replaced; old `assets/` files kept
- [ ] File permissions match the existing files; Apache can read them
- [ ] CDN/cache purged for `/` and `/index.html` (if there is one)
- [ ] Nothing else touched: no `.htaccess`, `api/`, `.env`/`config.php`, backend restart or database change
- [ ] ✅ `curl -sI https://<site>/assessment/cx` → `200`, `text/html`. Not a 404, and not the main radiant.digital site.
- [ ] ✅ `curl -sI https://<site>/index.html | grep -i cache-control` → `no-cache`

## C. CX questions
- [ ] ✅ **Executive:** 13 questions; the last is titled **"Results Check"**
- [ ] ✅ **Practitioner:** 13 questions; question 6 reads "Can you see where customers will hit friction before they report it?"; the last is "Results Check"
- [ ] ✅ Each question: 5 answers **without numbers**, then **"Don't know"** in italics; Next is disabled until something is chosen
- [ ] ✅ "Why this matters" tip shown, with **no** "Source:" line or links
- [ ] ✅ Save and exit half-way → reopen `/assessment/cx` → "Welcome back" resumes at the same question
- [ ] Saved-progress test, part 2 (if you did part 1): reload `/assessment/cx` in the same normal window.
  - If the live site was on **2026-11-12**: you start at the profile screen (expected).
  - If it was on a **2026-12-11** version: "Welcome back" appears and **Back** shows your answers.

## D. Results page
- [ ] ✅ Stage card with the five-stage ladder (Reactive → Embedded) and "You are here"
- [ ] ✅ **Scores by Dimension:** four bars (Strategy & Leadership, Insight & Understanding, Design & Delivery, Culture & Accountability), each with a score and "On track" / "Below target"
- [ ] ✅ **Results Check** card; the "one person's view" note; "What Embedded organizations do"
- [ ] ✅ No positioning chart and no "Early Movers / CX Leaders" groups
- [ ] Optional: answer "Don't know" to 3 or more scored questions → low-confidence note, and fewer than 9 answered → no stage, with "Go back to the questions"

## E. PDF report and emails (also confirms the PHP mailer, if you use it)
Submit **one Executive and one Practitioner** report, using an inbox you control.
- [ ] ✅ Page shows "Your report is on its way" with your email address
- [ ] ✅ **Respondent email:** To = your inbox only; subject "Your CX Maturity report from Radiant Digital"; BCC not visible; PDF attached
- [ ] ✅ PDF file name is `CX-Maturity-Assessment-Executive-<company>.pdf` / `CX-Maturity-Assessment-Practitioner-<company>.pdf`
- [ ] ✅ PDF says "Executive Track" / "Practitioner Track"; page 5 is **"Dimension by dimension"** with Focus area flags (compare `6-qa/sample-reports/*-p5.png`); the action plan says **60-day**
- [ ] **BCC received** by lam.huynh@ and elizabeth.holland@
- [ ] ✅ **Team email** "New CX Maturity lead — <name>": To connect@ + hello@; CC lam.huynh@, elizabeth.holland@, tushar.hande@, deena.bhattacharjee@; lead details + PDF
- [ ] Emails are not in spam
- [ ] If anything fails here: check the PHP error log for `[radiant-assessment]` lines, or the Node API's log for "Report email failed". A `400` response points to the request, a `5xx` to SMTP settings.

## F. Regression (unrelated functionality is unaffected)
- [ ] ✅ `/assessment/ai`: questions with numbered answers → results → report emailed to the **AI** recipients only
- [ ] ✅ Homepage: three hero cards; header button scrolls to the assessment section (desktop and mobile); no Leadership section
- [ ] ✅ `/chat`: "Assess my CX maturity" → CX card → profile asks for the role
- [ ] Contact form and chat assistant still work (they use the backend, which isn't touched)
- [ ] ✅ No JavaScript errors (the only console noise is the known GTM HTTP 400 on non-production domains)
- [ ] ✅ Accessibility (axe-core, WCAG 2.1 AA): 0 violations on all CX and AI assessment screens and the hub
- Note: the **homepage** has existing axe findings (button-name, color-contrast, label-content-name-mismatch, scrollable-region-focusable, svg-img-alt). They're identical to the 2026-11-12 build's, and the homepage isn't changed by this release. This is the one automated check that "fails".

## G. Go / no-go
- [ ] All of C–F pass on production → **go**. Send a short "done" note to the project owner.
- **Rollback:** restore the backed-up `index.html` (with the old `assets/` still in place, that fully restores the previous version). Nothing else to undo.
- [ ] After about a week: delete `assets/` files that are in neither list in `FILE_MANIFEST.md`
