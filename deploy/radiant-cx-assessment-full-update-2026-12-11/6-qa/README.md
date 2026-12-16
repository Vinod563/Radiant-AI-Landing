# QA evidence (2026-12-11, complete CX update)

Run against **this package's `1-frontend/dist`**, served by **Apache 2.4** with the package's `.htaccess` rules (`htaccess-used-in-qa.txt`, the Option A proxy line enabled). `/api` went to the release's Node email API, whose SMTP pointed at a local test mail server (`smtp_sink.py`) that records messages and never sends anything out. Config: `apache-qa-httpd.conf.txt`, `start-stack.sh`.

| File | What it is |
|---|---|
| `e2e-log.txt`, `e2e-results.json` | Full run: **170 of 171 checks passed**. The one failure is the homepage's existing accessibility findings, identical to the 2026-11-12 build's (the homepage is unchanged). |
| `screenshots/{desktop,tablet,mobile}/` | Profile, question, results and "report sent" screens; homepage; hub; `desktop/cx-resume-practitioner.png` (resuming saved progress) |
| `sample-reports/*.pdf` | The PDFs the test runs emailed (QA test names, not real people): one Executive, two Practitioner |
| `sample-reports/*-p5.png` | Page 5 of each PDF, "Dimension by dimension" |
| `e2e.mjs`, `pdftext.mjs`, `pdfshot.mjs`, `axe-home.mjs`, `smtp_sink.py` | The test scripts (Playwright 1.66 + axe-core 4.14) |

Coverage: five complete submissions (CX Executive desktop; CX Practitioner desktop and mobile; AI desktop and tablet), with every email checked for To/CC/BCC, subject, sender, STARTTLS, attached PDF and PDF content (track wording, Dimension by dimension, Focus areas, 60-day plan, file name); Practitioner v2 questions in place and retired ones gone; resuming saved progress from both 2026-12-11 builds; progress saved by the 2026-11-12 build starting fresh (new check); the chat-embedded CX assessment; the homepage at three sizes; WCAG 2.1 AA on every assessment screen.

Also checked by hand with `curl` through Apache: deep links (`/assessment/cx`, `/chat`) return `index.html`; `index.html` is `no-cache`; `assets/` are `max-age=31536000, immutable`; unknown `/api/...` paths return a JSON 404.

**Not covered:** the PHP mailer. No PHP runtime was available on the build machine. Its request format is unchanged; checklist §E on staging confirms it.

Re-run: start the stack as in `start-stack.sh`, then `node e2e.mjs <BASE_URL> <MAIL_DIR> <SHOT_DIR>` with `playwright` and `axe-core` installed next to the script.
