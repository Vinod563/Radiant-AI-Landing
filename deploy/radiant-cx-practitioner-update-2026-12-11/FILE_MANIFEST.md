# File manifest: what to add or replace on the server

## Website (static files)
| Package path | Server action |
|---|---|
| `1-frontend/dist/index.html` | **Replace** the app's `index.html` |
| `1-frontend/dist/assets/` (9 new files, below) | **Add.** Keep the old `assets/` files for about a week, then delete them. |
| `1-frontend/dist/assets/` (13 other files) | Identical to what is live. Overwriting is harmless. |
| `1-frontend/dist/images, logos, screenshots, favicon.svg, cio-100-awards.png, hero-bg.mp4` | Identical to what is live. Overwriting is harmless. |

New files in `assets/`:
```
AiAssessment-BVRxb-Cx.js
AssessmentHub-B7qTxWAA.js
CxAssessment-Dxmwnvkv.js
aiReportPdf-CgIdfIYr.js
assessmentProgress-DRnF2kXI.js
cxReportPdf-j4XoJX1a.js
generateReportPdf-CEja7mcD.js
index-BvNjH81N.js
index.es-BnNCtCS4.js
```
(The AI and hub file names change because they share code with the CX assessment. Their behaviour is unchanged. The stylesheet `index-BNmpMDUG.css` is unchanged.)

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
data/cxAssessment.js          Practitioner v2 questions, wording, and saved-progress carry-over
pages/CxAssessment.jsx        uses the saved-progress carry-over
utils/assessmentProgress.js   lets a page convert old saved progress instead of discarding it
utils/cxReportPdf.jsx         PDF file name follows the track
```
