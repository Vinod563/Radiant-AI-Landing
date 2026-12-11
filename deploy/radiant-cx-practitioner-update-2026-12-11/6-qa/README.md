# QA evidence (2026-12-11, Practitioner track release)

Run against the release build (`1-frontend/dist`) served locally, with the release's own Node email API pointed at a local test mail server (`smtp_sink.py`). The test mail server records messages and never sends anything out.

| File | What it is |
|---|---|
| `e2e-log.txt`, `e2e-results.json` | Full run: 169 of 170 checks passed. The one failure is the existing homepage accessibility findings, the same as in the previous release's run (the homepage is unchanged). |
| `screenshots/{desktop,tablet,mobile}/` | Profile, question, results and "report sent" screens; homepage; `desktop/cx-resume-practitioner.png` shows a practitioner resuming from progress saved by the previous release |
| `sample-reports/*.pdf` | The PDFs the test runs emailed (QA test names, not real people): one Executive, two Practitioner |
| `sample-reports/*-p5.png` | Page 5 of each PDF, the "Dimension by dimension" section |
| `e2e.mjs`, `pdftext.mjs`, `pdfshot.mjs`, `axe-home.mjs`, `smtp_sink.py` | The test scripts (Playwright + axe-core) |

New checks in this run: the practitioner track shows the v2 questions and not the retired ones; both CX tracks have 13 questions and a Results Check; each PDF uses its own track's wording and file name; and progress saved by the previous release resumes correctly (Executive unchanged, Practitioner answers carried over).

Re-run: `node e2e.mjs <BASE_URL> <MAIL_DIR> <SHOT_DIR>` with `playwright` and `axe-core` installed next to the script, and the email API's SMTP settings pointed at `python3 -I smtp_sink.py 2525 <MAIL_DIR> cert.pem key.pem`.

## Follow-up check: sources removed from the tips

After the run above, the "Source" line under each "Why this matters" tip was removed (`CHANGE_SUMMARY.md` §C). The `dist` in this package was rebuilt with that change, from a clean checkout of `614ad16` plus `4-source/release-vs-2026-08-12-baseline.patch`. Checked on that build:

- A CX question shows the "Why this matters" tip with no "Source:" text and no research links: `screenshots/desktop/cx-question-no-sources.png`.
- The other question screenshots in `screenshots/` were taken in the run above, before this change, so they still show the source line.
- Only the question screen changed. Scoring, results, PDFs and email do not use the sources, so the results of the run above still apply.
