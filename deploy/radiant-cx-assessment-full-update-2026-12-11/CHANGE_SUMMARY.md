# Change summary: CX Maturity Assessment, everything since the 2026-11-12 release

Content follows Beth Holland's CX Maturity Assessment v2.0 draft (2026-11-17) and her follow-up feedback. Source: git commits `9eb4037`, `d5ac354`, `040aa60`, `f4e5f4c`, `58d94c0` and `logs/PROJECT_LOG.md` (2026-11-25 to 2026-12-11). 13 source files changed, all in the website (`4-source/changed-files.txt`).

## A. Executive track questions
- **13 questions** (was 12): 12 scored questions with the v2.0 wording, plus a final unscored **"Results Check"** question.
- Each question has a **"Why this matters"** tip. Its text is shown; source lines and research links are not.

## B. Practitioner track questions
- **13 questions** (was 12), with the same structure as the Executive track.
- By dimension:
  - **Strategy & Leadership:** CX Strategy, Improvement Prioritization, Business Alignment
  - **Insight & Understanding:** Voice of the Customer, Research Depth, **Predictive Insight (new)**
  - **Design & Delivery:** Journey Management, Design Practice, Closed Loop
  - **Culture & Accountability:** CX Measurement, Frontline Enablement, **Employee Experience (new)**
- **Retired:** "Insight Infrastructure" (folded into Research Depth) and "Insight in the Routine".

## C. Answer format (both tracks)
- The 1–5 numbers are **no longer shown** next to answers.
- Every question has a **"Don't know"** option, shown last and in italics.
- The hint reads "…If you're not sure, choose Don't know." In the chat version, typed replies are prompted for the answer text instead of a number.

## D. Scoring rules (v2.0, both tracks)
- **A stage needs at least 9 of the 12 scored answers.** With fewer, no stage is shown. The page says how many were answered and offers **"Go back to the questions"** (it reopens at the first unanswered question).
- **A dimension needs at least 2 of its 3 answers.** Otherwise its bar is greyed out and reads "Not enough answers to score", on screen and in the PDF.
- **Stage caps**, each with a short explanatory note:
  - A weak **Predictive Insight** answer holds the stage at **Managing**.
  - An Embedded-range average with any dimension below 4 is shown as **Anticipating**.
- Strengths and focus areas follow the v2 rules, with a fixed tie order (Strategy, Insight, Design, Culture). A focus area is always named.

## E. Results page
- **Stage card:** five-stage ladder (Reactive, Listening, Managing, Anticipating, Embedded) with new v2 descriptions.
- **Scores by Dimension:** four bars, each with a score and "On track" / "Below target", or greyed out if there were too few answers.
- **Results Check** card on both tracks, showing the reading of the last question. It never changes the score.
- Notes: a **low-confidence note** when 3 or more answers are "Don't know", and an always-shown note that results reflect **one person's view**.
- **"What Embedded organizations do"** replaces "What CX Leaders Do". It describes the top stage, with no benchmark claims.
- **Removed until benchmark data exists:** the positioning chart, the "Early Movers / Progressing / CX Leaders" groups, the "6–12 months to the next stage" line, and the removed "What your scores say" card. This applies on screen, in the PDF and in the email HTML.

## F. PDF report (sent by email)
- **"What We See" is now "Dimension by dimension":** one paragraph per dimension in a fixed order, each with a score, a reading (Strength / Development gap / Foundational gap) and an orange **"Focus area"** flag on the one or two priorities. An opening line names the focus areas.
- This replaces the old "Strengths" list and "Considerations to watch" cards (they repeated each other).
- Wording is **track-specific**: Practitioner reports describe only the practices the Practitioner questions ask about.
- Cover/summary says **"Executive Track"** or **"Practitioner Track"**.
- **File name names the track:** `CX-Maturity-Assessment-Executive-<company>.pdf` / `…-Practitioner-<company>.pdf` (it used to say "Executive" for everyone).
- **60-day** sprint plan (not 90-day), recommended next step, Radiant's read, methodology and contact sections, with v2 wording.

## G. Report email
- Recipients, subjects and the covering email are **unchanged** (set in the 2026-11-12 release). The test run confirms them.
- The attached PDF carries all the changes in §F.
- The email-safe HTML copy of the report (`emailSafeReport.js`) is updated to match (§E removals, v2 dimension reads). Neither backend uses it in the email today, so this has no visible effect.

## H. Saved progress ("Save and exit")
- Progress saved on the **2026-11-12** version is not resumed (new storage key): the visitor starts again.
- Progress saved on either **2026-12-11** version resumes. Practitioner answers from the retired question IDs are carried to the new ones where they match.

## I. Not changed
- **AI Maturity Assessment:** no changes to questions, scoring, results or report. It shares components with CX (which is why some of its compiled file names change). Tests confirm it behaves as before.
- **Homepage, navigation, other pages, images:** unchanged. All non-code files are identical to the 2026-11-12 build.
- **Email backend (Node or PHP), `.env`/`config.php`, Apache configuration, database:** no change.
- **Not included on purpose** (still in git, not released): the homepage Leadership section, the data-governance case study and case-study layout changes, and the light/dark theme.
