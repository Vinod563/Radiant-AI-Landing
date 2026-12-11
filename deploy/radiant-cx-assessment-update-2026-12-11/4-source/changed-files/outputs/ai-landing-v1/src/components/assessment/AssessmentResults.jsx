import { useMemo, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, X, Info, ArrowLeft } from 'lucide-react'
import StageReveal from './StageReveal'
import ScoreBars from './ScoreBars'
import { STAGES as AI_STAGES } from './MaturityStaircase'
import GartnerPositioningView from './GartnerPositioningView'
import WhatAILeadersDo from './WhatAILeadersDo'
import AssessmentLeadForm from './AssessmentLeadForm'
import LockedReport from './LockedReport'
import { c, alpha, ACCENTS } from '../../theme/tokens'
import { buildEmailSafeReportHtml } from '../../utils/emailSafeReport.js'
import { getAQ, scoreAssessment, buildFindings, recommendNextStep } from '../../data/aiAssessment.js'
import { suggestedNextSteps } from '../../data/reportEditorial.js'
import {
  getCxQuestions, scoreCx, buildCxFindings, recommendCxNextStep, cxPositioningRead,
  sections as cxSections, departments as cxDepartments, STAGE_LADDER as CX_STAGES, TOTAL_STAGES as CX_TOTAL, CX_POSITION_CLUSTERS,
  CX_SCREEN_COPY, CX_BENCHMARKS_ENABLED,
} from '../../data/cxAssessment.js'
import { cxSuggestedNextSteps, CX_EMBEDDED_CONTENT, CX_EMBEDDED_TITLE } from '../../data/cxReportEditorial.js'

// Lead-form copy per assessment (the CX list mirrors the AI one).
const LEAD_BULLETS = {
  ai: [
    'Full findings: your top 3 strengths and top 3 gaps by dimension',
    'Radiant Digital\'s strategic read, editorial perspective on your stage',
    'One prioritized next step with rationale',
    'Competitive positioning vs. AI leaders in your sector',
  ],
  cx: [
    'Full findings: your strengths and gaps across all four CX dimensions',
    'Radiant Digital\'s strategic read, editorial perspective on your stage',
    'One prioritized next step, with a 60-day sprint plan',
  ],
}

/**
 * AssessmentResults: shared results component for both AI Maturity and CX Maturity.
 *
 * FREE preview (visible to all):
 *   AI: StageReveal (with inline stage staircase) → ScoreBars → GartnerPositioningView → WhatAILeadersDo → gate
 *   CX: StageReveal → cap note → ScoreBars → Results Check + notes → "What Embedded organizations do" → gate.
 *       The positioning chart is off until benchmark data exists (CX_BENCHMARKS_ENABLED).
 *
 * GATED (unlocked after lead form):
 *   - PDF generated client-side and downloaded immediately (primary, guaranteed delivery,
 *     doesn't depend on the email backend at all)
 *   - Backend also receives the lead + an email-safe HTML version of the report
 *     (table-based, inline-styled) so it can be embedded directly in the email body,
 *     this is the practical fallback for email providers like Web3Forms that can't
 *     send attachments. The raw PDF bytes (base64) are sent too, for providers that
 *     *can* attach files.
 *   - "View report online" still opens the richer in-app HTMLReportViewer modal as a bonus.
 *
 * Props: kind ('ai'|'cx'), profile, answers,
 *        onReviewAnswers (CX, optional): go back to the questions when no stage can be shown
 */
export default function AssessmentResults({ kind, profile, answers, headingAs: Heading = 'h1', onReviewAnswers }) {
  const isAi = kind === 'ai'
  const ACCENT = isAi ? ACCENTS.ai : ACCENTS.cx

  const [submitted, setSubmitted] = useState(false)
  const [unlockOpen, setUnlockOpen] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [emailDelivered, setEmailDelivered] = useState(false)

  const gateRef = useRef(null)

  // ── Scoring ───────────────────────────────────────────────────────────────
  const result = useMemo(() => {
    if (isAi) {
      const scored = scoreAssessment(answers, getAQ(profile.role))
      return {
        ...scored,
        findings: buildFindings(scored.sectionAverages),
        nextStep: recommendNextStep(scored.sectionAverages),
        suggested: suggestedNextSteps({
          role: profile.role,
          stageIndex: scored.stage.index,
          sectionAverages: scored.sectionAverages,
        }),
      }
    }
    const scored = scoreCx(answers, getCxQuestions(profile.role))
    // Fewer than 9 of 12 answered: no stage, only dimension results (v2 rule 4)
    if (!scored.stage) return { ...scored, withheld: true }
    return {
      ...scored,
      findings: buildCxFindings(scored.sectionAverages, profile.role),
      nextStep: recommendCxNextStep(scored.sectionAverages),
      suggested: cxSuggestedNextSteps({ sectionAverages: scored.sectionAverages }),
      positioning: cxPositioningRead({ sectionAverages: scored.sectionAverages, stageIndex: scored.stage.index }),
    }
  }, [isAi, profile, answers])

  const assessment = isAi ? 'AI Maturity' : 'CX Maturity'
  const headline = result.stage ? `Your result: Stage ${result.stage.index}, ${result.stage.name}.` : ''

  // ── Report delivery (email-only) ──────────────────────────────────────────
  // The full report is delivered by email as a well-formatted PDF (the vector
  // report from generateReportPdf, paginated with clean page breaks). Nothing is
  // downloaded in the browser, on submit we POST the lead + the PDF (base64) +
  // an email-safe HTML fallback to the backend, which emails it to the
  // respondent and notifies the Radiant team.
  const sendReport = async (lead) => {
    const { getReportPdfBase64 } = await import('../../utils/generateReportPdf.js')
    const { base64, filename } = await getReportPdfBase64({ kind, profile, answers })
    const emailHtml = buildEmailSafeReportHtml({ kind, profile, result })

    let delivered = false
    try {
      const apiUrl = import.meta.env.VITE_CHAT_API_URL || ''
      const res = await fetch(`${apiUrl}/api/assessment-report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...lead,
          assessment,
          headline,
          pdfBase64: base64,
          pdfFilename: filename,
          // HTML fallback for text-only email providers
          emailHtml,
          emailHtmlFilename: `radiant-${kind}-assessment-report.html`,
        }),
      })
      delivered = res.ok
    } catch {
      delivered = false
    }

    setSentTo(lead.email)
    setEmailDelivered(delivered)
    setSubmitted(true)
    setUnlockOpen(false)
  }

  const defaults = {
    name: profile?.fullName || '',
    email: profile?.workEmail || '',
    company: profile?.companyName || '',
    sector: profile?.sector || '',
    orgSize: profile?.orgSize || '',
    department: profile?.department || '',
  }

  if (result.withheld) {
    const SubHeading = Heading === 'h1' ? 'h2' : 'h3'
    return (
      <div className="space-y-5">
        <Heading className="text-text-secondary text-[13px] font-display font-semibold uppercase tracking-wider no-print">
          CX Maturity Assessment: Your Results
        </Heading>
        {/* In place of the stage card (fewer than 9 of 12 answered) */}
        <div className="mag-card p-8 lg:p-10">
          <span className="kicker mb-3">Your CX Maturity</span>
          <SubHeading className="font-display font-bold text-ink text-xl lg:text-2xl mb-3">{CX_SCREEN_COPY.stageWithheldTitle}</SubHeading>
          <p className="text-text-secondary text-base leading-relaxed">
            {CX_SCREEN_COPY.stageWithheldBody(result.answeredCount, result.scoredTotal, result.minForStage)}
          </p>
          {onReviewAnswers && (
            <button type="button" onClick={onReviewAnswers}
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-display font-semibold transition-colors no-print"
              style={{ background: alpha(ACCENT, 10), border: `1px solid ${alpha(ACCENT, 45)}`, color: ACCENT }}>
              <ArrowLeft size={15} aria-hidden="true" /> Go back to the questions
            </button>
          )}
        </div>
        <ScoreBars sectionAverages={result.sectionAverages} sections={cxSections} notEnoughLabel={CX_SCREEN_COPY.notEnoughAnswers} />
        <CxResultNotes result={result} accent={ACCENT} />
      </div>
    )
  }

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between no-print">
          {/* Page heading (h1 on the standalone page, h2 inside the chat) */}
          <Heading className="text-text-secondary text-[13px] font-display font-semibold uppercase tracking-wider">
            {isAi ? 'AI Maturity Assessment' : 'CX Maturity Assessment'}: Your Results
          </Heading>
          {!submitted && (
            <button
              type="button"
              onClick={() => setUnlockOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-display font-semibold transition-colors"
              style={{ background: alpha(ACCENT, 10), border: `1px solid ${alpha(ACCENT, 45)}`, color: ACCENT }}
            >
              <FileText size={15} aria-hidden="true" /> Get full report
            </button>
          )}
        </div>

        {/* ── FREE PREVIEW ─────────────────────────────────────────────── */}

        {/* Card 1: maturity reveal with the ascending stage staircase inline */}
        {isAi
          ? <StageReveal stage={result.stage} accent={ACCENT} stages={AI_STAGES} />
          : <StageReveal stage={result.stage} accent={ACCENT} stages={CX_STAGES} kicker="Your CX Maturity"
              note={result.stage.index < CX_TOTAL
                ? '' // no time-to-next-stage claim without benchmark data (Beth, Dec 2026)
                : "You're at the top of the CX maturity curve: the focus now is sustaining and compounding the advantage."} />}

        {/* CX stage cap (v2 §6): why the stage shown is below the score range */}
        {!isAi && result.cap && <CxNote accent={ACCENT}>{result.cap.message}</CxNote>}

        {/* Card 2: score breakdown */}
        {isAi
          ? <ScoreBars sectionAverages={result.sectionAverages} />
          : <ScoreBars sectionAverages={result.sectionAverages} sections={cxSections} notEnoughLabel={CX_SCREEN_COPY.notEnoughAnswers} />}

        {/* CX: Results Check reading, Don't-know reliability note, single-respondent note */}
        {!isAi && <CxResultNotes result={result} accent={ACCENT} />}

        {/* Card 3: Gartner positioning (CX: only once benchmark data exists) */}
        {isAi
          ? <GartnerPositioningView
              sectionAverages={result.sectionAverages}
              stageIndex={result.stage.index}
              companyName={profile?.companyName || 'Your Organization'}
              accent={ACCENT}
            />
          : CX_BENCHMARKS_ENABLED && <GartnerPositioningView
              sectionAverages={result.sectionAverages}
              stageIndex={result.stage.index}
              companyName={profile?.companyName || 'Your Organization'}
              accent={ACCENT}
              read={result.positioning}
              clusters={CX_POSITION_CLUSTERS}
              subtitle="Where your organization sits relative to CX leaders and the broader market."
            />}

        {/* Card 4: AI: what leaders at the next stage do. CX: what the top stage looks like, no benchmark */}
        {isAi
          ? <WhatAILeadersDo currentIndex={result.stage.index} accent={ACCENT} />
          : <WhatAILeadersDo currentIndex={result.stage.index} accent={ACCENT}
              content={CX_EMBEDDED_CONTENT} kicker={CX_EMBEDDED_TITLE} maxStage={CX_TOTAL}
              badge={`Stage ${CX_TOTAL} · ${CX_STAGES[CX_TOTAL - 1].name}`} />}

        {/* ── LOCKED FULL REPORT (blurred → modal form → unlocked) ──────── */}
        <div ref={gateRef} className="scroll-mt-24">
          <LockedReport
            kind={kind}
            result={result}
            accent={ACCENT}
            unlocked={submitted}
            emailDelivered={emailDelivered}
            sentTo={sentTo}
            form={
              <AssessmentLeadForm
                accent={ACCENT}
                title="Unlock your full PDF report"
                body="Enter your details and we'll email you the complete PDF: your strengths and gaps dimension by dimension, Radiant Digital's read on your stage, and your prioritized next step."
                bullets={LEAD_BULLETS[kind]}
                defaults={defaults}
                submitLabel="Unlock & email me the PDF"
                onSend={sendReport}
                {...(isAi ? {} : { departments: cxDepartments })}
                bare
              />
            }
          />
        </div>
      </div>

      {/* ── Unlock modal, lead form ─────────────────────────────────────── */}
      <AnimatePresence>
        {unlockOpen && !submitted && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          >
            <div className="absolute inset-0 backdrop-blur-sm" style={{ background: c('scrim') }} onClick={() => setUnlockOpen(false)} />
            <motion.div
              className="relative z-10 w-full max-w-2xl my-auto"
              initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setUnlockOpen(false)}
                className="absolute -top-2 -right-2 z-20 w-9 h-9 rounded-full flex items-center justify-center text-ink transition-colors"
                style={{ background: c('surface-raised'), border: `1px solid ${c('border-strong')}` }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <AssessmentLeadForm
                accent={ACCENT}
                title="Get your full assessment report"
                body={`We'll email you a complete read of your ${isAi ? 'AI' : 'CX'} maturity: your specific strengths, gap analysis, Radiant Digital's strategic perspective, and the highest-impact action to take next.`}
                bullets={[...LEAD_BULLETS[kind], 'Delivered to your inbox as a PDF']}
                defaults={defaults}
                submitLabel="Email me my full report"
                onSend={sendReport}
                {...(isAi ? {} : { departments: cxDepartments })}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** A short highlighted note on the CX results screen. */
function CxNote({ accent, children }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl px-4 py-3 bg-surface border border-line">
      <Info size={14} aria-hidden="true" className="mt-0.5 flex-shrink-0" style={{ color: accent }} />
      <p className="text-text-secondary text-sm leading-relaxed">{children}</p>
    </div>
  )
}

/**
 * CX v2 §5–6: the Results Check reading (shown beside the stage, never part of
 * the score), the low-confidence note for 3+ Don't know answers, and the
 * always-shown single-respondent note.
 */
function CxResultNotes({ result, accent }) {
  const rc = result.resultsCheck
  return (
    <div className="space-y-3">
      {rc && (
        <div className="mag-card p-8 lg:p-10">
          <span className="kicker mb-3">Results Check</span>
          <h3 className="font-display font-bold text-ink text-lg mb-2" style={{ color: accent }}>{rc.label}</h3>
          <p className="text-text-secondary text-base leading-relaxed">{rc.message}</p>
        </div>
      )}
      {result.lowConfidence && <CxNote accent={accent}>{CX_SCREEN_COPY.lowConfidenceNote}</CxNote>}
      <CxNote accent={accent}>{CX_SCREEN_COPY.singleRespondentNote}</CxNote>
    </div>
  )
}
