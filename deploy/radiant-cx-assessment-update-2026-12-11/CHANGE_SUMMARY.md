# Change summary: since the 2026-11-12 release

Sources: git history (commits `9eb4037`, `d5ac354`, `040aa60`) and `logs/PROJECT_LOG.md` entries from 2026-11-25 to 2026-12-11. The content follows Beth Holland's CX Maturity Assessment v2.0 draft (2026-11-17) and her follow-up feedback.

## A. CX questions and answers
- **Executive track: 13 questions** (was 12). That's 12 scored questions with new v2 wording, plus a final unscored **"Results Check"** question. Each question has a "Why this matters" note with linked sources.
- **Practitioner track: 12 questions**, unchanged wording (version 1 for now).
- **Both tracks:** the 1–5 numbers are no longer shown next to the answers, and every question has a **"Don't know"** option, shown last and in italics.
- The hint under each question now says "Tap an option… If you're not sure, choose Don't know." In the chat version, typed replies are prompted for the answer text instead of a number.

## B. CX scoring rules (v2)
- **A stage needs at least 9 of the 12 scored questions answered.** With fewer, the results page shows no stage. It says how many were answered and offers **"Go back to the questions"**, which reopens at the first unanswered question.
- **A dimension needs at least 2 of its 3 questions answered.** Otherwise its bar is greyed out and reads **"Not enough answers to score"**. The same applies in the PDF.
- **Stage caps.** Two rules can show a lower stage than the average suggests, with a short note explaining why:
  - A weak answer on question I3 (seeing friction before customers report it) holds the stage at **Managing**.
  - An Embedded-range average with any dimension below 4 is shown as **Anticipating**.
- Strengths and focus areas follow the v2 rules, including a fixed tie order (Strategy, Insight, Design, Culture). A focus area is always named, even when every dimension scores 3.5 or higher.

## C. CX results page
- New **Results Check** card (Executive track), showing the reading of the final question next to the stage. It never changes the score.
- New notes: a **low-confidence note** when 3 or more answers are "Don't know", and a note that results reflect a **single respondent**, which is always shown.
- New v2 stage descriptions and next steps.
- **Removed until benchmark data exists:** the positioning chart and the "Early Movers / Progressing / CX Leaders" groups, on screen, in the PDF and in the email. Also removed: the "6–12 months to the next stage" line and the "Competitive positioning vs. CX leaders" bullet on the report form.
- "What CX Leaders Do" is now **"What Embedded organizations do"**, which describes the top stage with no benchmark claims.

## D. CX PDF report
- **"What We See" is now "Dimension by dimension."** It has a paragraph for each of the four dimensions, in a fixed order. Each shows the score, a reading (Strength, Development gap or Foundational gap) and an orange **"Focus area"** flag on the one or two priorities. An opening line names the focus areas.
- This replaces the earlier "Strengths" list and "Considerations to watch" cards, which used the same wording. Nothing is repeated.
- The 60-day plan, recommended next step, Radiant's read, methodology and contact sections are unchanged in structure, with v2 wording where it applies.

## E. Not changed
- **AI Maturity Assessment:** no changes to questions, scoring, results or report. It shares components with CX, and our test run confirms it behaves as before.
- **Homepage, navigation, other pages:** unchanged. Compiled output outside the assessments is identical to the 2026-11-12 build.
- **Email backend, recipients and subjects:** unchanged. The test run confirms the routing from 2026-11-12.
- **Database, Apache config:** none involved.
