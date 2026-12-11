# Deployment checklist

Run sections C–F on **staging first** (if available), then repeat them on production right after go-live.
✅ = verified by us on the build machine (release build, real Node email API, local test mail server that sends nothing out, current recipient routing, 2026-12-11). Evidence is in `6-qa/` (169 of 170 automated checks passed; the one exception is in section F). These items still need checking on your servers.

Use a **private/incognito window** for every check, unless the step says otherwise, so old files and saved progress don't interfere.

## A. Before deploying
- [ ] README §1 confirmed: the previous release is what's live (CX answers have no numbers and end with "Don't know")
- [ ] **Saved-progress test, part 1 (optional but recommended).** In a **normal** (not private) window on the live site: open `/assessment/cx`, choose **Practitioner**, answer the first 5 questions, then **Save and exit**. Leave that window's browser open for part 2.
- [ ] Backup taken of the app's web root (`index.html` + `assets/` + everything else)
- [ ] CX recipients told that test emails are coming (lam.huynh@, elizabeth.holland@, tushar.hande@, deena.bhattacharjee@, connect@, hello@)
- [ ] Optional: code review of `4-source/release-vs-2026-12-11-release.patch`

## B. Deploy
- [ ] `1-frontend/dist/` contents uploaded; `index.html` replaced; old `assets/` files kept
- [ ] `/assessment/cx` loads the app (not a 404)
- [ ] Nothing else touched: no backend, `.env`, Apache or database change

## C. CX questions
- [ ] ✅ Practitioner role: **13 questions**. Question 2 reads "How do you decide which experience improvements to pursue?", question 6 reads "Can you see where customers will hit friction before they report it?", and the last one is titled **"Results Check"**.
- [ ] ✅ Executive role: still **13 questions**, unchanged
- [ ] ✅ Each question shows 5 answers **without numbers**, then **"Don't know"**
- [ ] "Why this matters" appears under the answers on both tracks, with **no** "Source:" line or research links under it
- [ ] ✅ Save and exit half-way → reopen `/assessment/cx` → "Welcome back… Start over" resumes at the same question
- [ ] **Saved-progress test, part 2** (if you did part 1): in the same normal window, after go-live, reload `/assessment/cx` → "Welcome back" is shown, it opens at **question 6 of 13**, and **Back** shows your earlier answers still selected

## D. CX results page
- [ ] ✅ Practitioner run: stage card, four dimension bars and a **Results Check** card
- [ ] ✅ Executive run: same as before
- [ ] "Get full report" → form pre-filled → submit → "Your report is on its way" with the email address shown

## E. CX PDF report and emails
Submit one **Practitioner** CX report using a test inbox you control.
- [ ] ✅ **Respondent email:** To = test inbox only; subject "Your CX Maturity report from Radiant Digital"; PDF attached; BCC not visible
- [ ] ✅ PDF file name starts with **`CX-Maturity-Assessment-Practitioner-`**
- [ ] **BCC received** by lam.huynh@ and elizabeth.holland@
- [ ] ✅ **Team email** "New CX Maturity lead — <name>": To connect@ + hello@; CC lam.huynh@, elizabeth.holland@, tushar.hande@, deena.bhattacharjee@; lead details + PDF
- [ ] ✅ PDF cover/summary says **"Practitioner Track"**; "Dimension by dimension" uses practitioner wording (see `6-qa/sample-reports/pdf-cx-practitioner-*-p5.png`)
- [ ] Emails didn't land in spam

## F. Regression
- [ ] ✅ `/assessment/ai`: 12 questions with numbered answers → results → report emailed to the AI recipients only
- [ ] ✅ Homepage unchanged: three hero cards, header button scrolls to the assessment section (desktop and mobile), no Leadership section
- [ ] ✅ Chat: "Assess my CX maturity" → CX card → profile asks for the role
- [ ] ✅ No JavaScript errors on any tested page (the only console messages are the known GTM HTTP 400s in the README)
- [ ] ✅ Accessibility (axe-core WCAG 2.1 AA): 0 violations on the CX and AI profile, question, results and report form screens and on the hub
- Note: the **homepage** has existing axe findings (button-name, color-contrast, label-content-name-mismatch, scrollable-region-focusable, svg-img-alt). They are the same findings as in the previous release's test run, and the homepage is unchanged by this release. This is the one automated check that "fails".

## G. Go/no-go and rollback
- [ ] All the above pass on production → go
- **Rollback:** restore the backed-up `index.html` (with the old `assets/` still in place, that fully restores the previous version). Nothing else to undo.
