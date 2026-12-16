# File manifest

## Deploy: website (static files) → the app's web root
| Package path | Server action |
|---|---|
| `1-frontend/dist/index.html` | **Replace** |
| `1-frontend/dist/assets/` (10 new files, below) | **Add.** Keep the existing `assets/` files for about a week, then delete the ones not in this list or the "unchanged" list. |
| `1-frontend/dist/assets/` (12 unchanged files, below) | Already on the server; identical. Overwriting is harmless. |
| `1-frontend/dist/images/`, `logos/`, `screenshots/`, `favicon.svg`, `cio-100-awards.png`, `hero-bg.mp4` | Identical to the 2026-11-12 release. Overwriting is harmless. |

`radiant-server-upload-cx-full-2026-12-11.zip` contains exactly `1-frontend/dist/`, inside a `public_html/` folder.

New files in `assets/` (compared with the 2026-11-12 release):
```
AiAssessment-C6tpRCqQ.js        cxReportPdf-XZ7czckC.js
AssessmentHub-BKEcGPdT.js       generateReportPdf-DLKPdg0J.js
CxAssessment-emnXOXlJ.js        index-Bjgduy0q.js
aiReportPdf-CJl1k1qm.js         index-H_E53thP.css
assessmentProgress-BXuhpq-_.js  index.es-COOI4m0c.js
```
Unchanged files in `assets/`:
```
Animated-Drxwh8NY.js  ColorSet-BtHlXrm6.js  Scrollbar-CoGjfQoL.js  Slice-CXiofE73.js
Theme-BaBVysYn.js     html2canvas.esm-CBrSDip1.js  index-DJPsRx1k.js  index-W56__sfh.js
percent-DQJpw557.js   purify.es-CPrKKeqe.js  tslib.es6-CTYbIaVE.js  xy-6Bjw4r90.js
```
If one of the earlier 2026-12-11 packages is already live, the "new" files are already on the server, with the same names and content. Uploading again is harmless.

The AI-assessment and hub files get new names only because they share code with the CX assessment. Their behaviour is unchanged.

## No change: email backend
| | |
|---|---|
| Node API (`radiant-chat-api`), `.env` | No change, no restart |
| PHP mailer (`api/assessment-report.php`, `radiant-assessment-mailer/`, `config.php`) | No change |

`2-backend-node-UNCHANGED/` and `3-backend-php-UNCHANGED/` are **reference copies** of the 2026-11-12 backend files, byte-identical to what that release delivered. **Don't redeploy them** unless the 2026-11-12 backend step was never done (README §2 says to stop and contact the project owner in that case).

## No change: Apache / server configuration
`1-frontend/apache/htaccess.reference` is the reference from the 2026-11-12 release, for **comparison only**. Merge; never overwrite the live `.htaccess` or vhost.

## No change: database
No SQL, schema or migration. The assessments don't use a database (`5-database/README.md`).

## Not to be deployed
| Path | What it is |
|---|---|
| `4-source/` | `release-vs-2026-11-12-release.patch` (only this release's changes, 13 files), `release-vs-2026-08-12-baseline.patch` (everything since `614ad16`, for rebuilding), `changed-files/` (full text of the 13 files) |
| `6-qa/` | Our test evidence and test scripts |

## Source files changed since the 2026-11-12 release
All in `outputs/ai-landing-v1/src/`:
```
data/cxAssessment.js                         Executive + Practitioner v2 questions, scoring rules, stage caps, saved-progress carry-over
data/cxReportEditorial.js                    v2 stage reads, dimension reads, next steps
pages/CxAssessment.jsx                       v2 flow, saved-progress carry-over
pages/Chat.jsx                               chat prompt when answer numbers are hidden
components/assessment/QuestionRunner.jsx     no numbers, "Don't know", tip without sources
components/assessment/AssessmentQuestionCard.jsx  same, for the assessment inside the chat
components/assessment/AssessmentResults.jsx  results page: withheld stage, Results Check, notes, removed benchmark items
components/assessment/ScoreBars.jsx          Scores by Dimension, "Not enough answers to score"
components/assessment/StageReveal.jsx        five-stage ladder wording
components/assessment/WhatAILeadersDo.jsx    "What Embedded organizations do"
utils/cxReportPdf.jsx                        PDF: "Dimension by dimension", track wording, file name
utils/emailSafeReport.js                     email-safe HTML copy of the report (not used by the backends)
utils/assessmentProgress.js                  new CX storage key, lets old saved progress be converted
```
