# Deployment checklist

Run sections C–F on **staging first** (if available), then repeat them on production right after go-live.
✅ = verified by us on the build machine (release build, real Node email API, local test mail server that sends nothing out, 2026-11-12 recipient routing, 2026-12-11). Evidence is in `6-qa/` (144 of 145 automated checks passed; the one exception is in section F). These items still need checking on your servers.

Use a **private/incognito window** for every check, so old files and saved progress don't interfere.

## A. Before deploying
- [ ] README §1 confirmed: the 2026-11-12 release is what's live (hero card "Lead With Experience", header button "Assess Your AI and CX Readiness")
- [ ] Backup taken of the app's web root (`index.html` + `assets/` + everything else)
- [ ] CX recipients told that test emails are coming (lam.huynh@, elizabeth.holland@, tushar.hande@, deena.bhattacharjee@, connect@, hello@)
- [ ] Optional: code review of `4-source/release-vs-2026-11-12-release.patch`

## B. Deploy
- [ ] `1-frontend/dist/` contents uploaded; `index.html` replaced; old `assets/` files kept
- [ ] `/assessment/cx` loads the app (not a 404)
- [ ] Nothing else touched: no backend, `.env`, Apache or database change

## C. CX questions
- [ ] ✅ `/assessment/cx`, Executive role: **13 questions**. The last one is titled **"Results Check"**.
- [ ] ✅ Practitioner role: **12 questions**
- [ ] ✅ Each question shows 5 answers **without numbers**, then **"Don't know"** in italics, set slightly apart
- [ ] ✅ Next stays disabled until an answer is chosen
- [ ] "Why this matters" appears under the answers, with source links that open
- [ ] Save and exit half-way → reopen `/assessment/cx` → "Welcome back… Start over" resumes at the same question

## D. CX results page
- [ ] ✅ Executive run: stage card, four dimension bars and a **Results Check** card
- [ ] ✅ No positioning chart and no "Early Movers / Progressing / CX Leaders" text
- [ ] ✅ The removed "What your scores say" card is not shown
- [ ] "What Embedded organizations do" panel appears (not "What CX Leaders Do")
- [ ] A note says results reflect a single respondent
- [ ] **Not enough answers:** answer **"Don't know" on 4 or more** of the first 12 questions → no stage is shown, the page says how many were answered, and **"Go back to the questions"** reopens at the first "Don't know"
- [ ] **One dimension unscored:** answer "Don't know" on 2 of a dimension's 3 questions (for example the first two Strategy questions), everything else normal → that bar is greyed with "Not enough answers to score"
- [ ] ✅ "Get full report" → form pre-filled → submit → "Your report is on its way" with the email address shown

## E. CX PDF report and emails
Submit one CX report (Executive) using a test inbox you control.
- [ ] ✅ **Respondent email:** To = test inbox only; subject "Your CX Maturity report from Radiant Digital"; PDF attached; From = production `MAIL_FROM`; BCC not visible
- [ ] **BCC received** by lam.huynh@ and elizabeth.holland@
- [ ] ✅ **Team email** "New CX Maturity lead — <name>": To connect@ + hello@; CC lam.huynh@, elizabeth.holland@, tushar.hande@, deena.bhattacharjee@; lead details + PDF
- [ ] ✅ PDF section "03 What We See" reads **"Dimension by dimension"**: an opening line naming the focus area(s), then all four dimensions, each with score, reading and paragraph, and orange "Focus area" on the priorities (see `6-qa/sample-reports/*-p5.png`)
- [ ] ✅ PDF has no "Considerations to watch" block and no positioning chart; the plan reads **"60-day"**
- [ ] Emails didn't land in spam

## F. Regression
- [ ] ✅ `/assessment/ai`: 12 questions with numbered answers → results → report emailed to the AI recipients only (not elizabeth.holland@, tushar.hande@, deena.bhattacharjee@)
- [ ] ✅ Homepage unchanged: three hero cards, header button scrolls to the assessment section (desktop and mobile), no Leadership section
- [ ] ✅ Chat: "Assess my CX maturity" → CX card → profile asks for the role
- [ ] ✅ No JavaScript errors on any tested page (the only console messages are the known GTM HTTP 400s in the README)
- [ ] ✅ Accessibility (axe-core WCAG 2.1 AA): 0 violations on the CX and AI profile, question, results and report form screens and on the hub
- Note: the **homepage** has existing axe findings (button-name, color-contrast, label-content-name-mismatch, scrollable-region-focusable, svg-img-alt). They are identical on the live 2026-11-12 build (`6-qa/axe-homepage-vs-live.txt`) and outside this release. This is the one automated check that "fails".

## G. Go/no-go and rollback
- [ ] All the above pass on production → go
- **Rollback:** restore the backed-up `index.html` (with the old `assets/` still in place, that fully restores the previous version). Nothing else to undo.
