# QA evidence (2026-12-11)

Run against the release build (`1-frontend/dist`) served locally, with the release's own Node email API pointed at a local test mail server (`smtp_sink.py`). The test mail server records messages and never sends anything out.

| File | What it is |
|---|---|
| `e2e-log.txt`, `e2e-results.json` | Full run: 144 of 145 checks passed. The one failure is the existing homepage accessibility findings (see `axe-homepage-vs-live.txt`). |
| `axe-homepage-vs-live.txt` | Homepage accessibility scan of the live 2026-11-12 build and of this release, using the same axe-core version. The results are identical. |
| `screenshots/{desktop,tablet,mobile}/` | Profile, question, results and "report sent" screens; homepage |
| `sample-reports/*.pdf` | The PDFs the test runs emailed (QA test names, not real people) |
| `sample-reports/*-p5.png` | Page 5 of each PDF, showing the new "Dimension by dimension" section |
| `e2e.mjs`, `pdftext.mjs`, `pdfshot.mjs`, `axe-home.mjs`, `smtp_sink.py` | The test scripts (Playwright + axe-core) |

Re-run: `node e2e.mjs <BASE_URL> <MAIL_DIR> <SHOT_DIR>` with `playwright` and `axe-core` installed next to the script, and the email API's SMTP settings pointed at `python3 -I smtp_sink.py 2525 <MAIL_DIR> cert.pem key.pem`.
