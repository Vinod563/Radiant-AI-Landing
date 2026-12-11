# File manifest: what to add or replace on the server

## Website (static files)
| Package path | Server action |
|---|---|
| `1-frontend/dist/index.html` | **Replace** the app's `index.html` |
| `1-frontend/dist/assets/` (10 new files, below) | **Add.** Keep the old `assets/` files for about a week, then delete them. |
| `1-frontend/dist/assets/` (12 other files) | Identical to what is live. Overwriting is harmless. |
| `1-frontend/dist/images, logos, screenshots, favicon.svg, cio-100-awards.png, hero-bg.mp4` | Identical to what is live. Overwriting is harmless. |

New files in `assets/`:
```
AiAssessment-CTuri6LS.js
AssessmentHub-DbqWT-cU.js
CxAssessment-eLzFnDWR.js
aiReportPdf-CHEmbC0C.js
assessmentProgress-DtrPZNAD.js
cxReportPdf-D5HlIV-I.js
generateReportPdf-Ducl7f6t.js
index-BNmpMDUG.css
index-qfAJp5sA.js
index.es-CETKNqAv.js
```
(The AI and hub file names change because they share code with the CX assessment. Their behaviour is unchanged.)

## Email backend
**No change.** Leave `radiant-chat-api` (or the PHP mailer), `.env`, `config.json` and `config.php` as they are. No restart needed.

## Apache / server config
**No change.**

## Database
**No change.** The assessments don't use a database.

## Not to be deployed
| Path | Why |
|---|---|
| `4-source/` | Source patches and full changed files, for code review and rebuilding |
| `6-qa/` | Our test evidence and test scripts |

## Source files changed in this release
All in `outputs/ai-landing-v1/src/` (also listed in `4-source/changed-files.txt`):
```
components/assessment/AssessmentQuestionCard.jsx
components/assessment/AssessmentResults.jsx
components/assessment/QuestionRunner.jsx
components/assessment/ScoreBars.jsx
components/assessment/StageReveal.jsx
components/assessment/WhatAILeadersDo.jsx
data/cxAssessment.js
data/cxReportEditorial.js
pages/Chat.jsx
pages/CxAssessment.jsx
utils/assessmentProgress.js
utils/cxReportPdf.jsx
utils/emailSafeReport.js
```
