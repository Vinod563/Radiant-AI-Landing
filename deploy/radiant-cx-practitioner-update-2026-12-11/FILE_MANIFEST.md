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
AiAssessment-C6tpRCqQ.js
AssessmentHub-BKEcGPdT.js
CxAssessment-emnXOXlJ.js
aiReportPdf-CJl1k1qm.js
assessmentProgress-BXuhpq-_.js
cxReportPdf-XZ7czckC.js
generateReportPdf-DLKPdg0J.js
index-Bjgduy0q.js
index-H_E53thP.css
index.es-COOI4m0c.js
```
(The AI and hub file names change because they share code with the CX assessment. Their behaviour is unchanged. The stylesheet changes only because the source-link styling is no longer used.)

`radiant-server-upload-2026-12-11-practitioner.zip` contains exactly `1-frontend/dist/`, in a `public_html/` folder.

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
components/assessment/QuestionRunner.jsx          no "Source" line under the "Why this matters" tip
components/assessment/AssessmentQuestionCard.jsx  same, for the assessment inside the chat
data/cxAssessment.js          Practitioner v2 questions, wording, and saved-progress carry-over
pages/CxAssessment.jsx        uses the saved-progress carry-over
utils/assessmentProgress.js   lets a page convert old saved progress instead of discarding it
utils/cxReportPdf.jsx         PDF file name follows the track
```
