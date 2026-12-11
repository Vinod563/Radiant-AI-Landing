import { useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import AssessmentHeader from '../components/assessment/AssessmentHeader'
import { useAssessmentProgress, usePageTitle } from '../utils/assessmentProgress.js'
import Footer from '../components/shared/Footer'
import { ACCENTS } from '../theme/tokens'
import ProfileForm from '../components/assessment/ProfileForm'
import QuestionRunner from '../components/assessment/QuestionRunner'
import AssessmentResults from '../components/assessment/AssessmentResults'
import { roles, departments, getCxQuestions, migrateCxProgress, sectionMeta, sampleProfile, sampleAnswers, CX_SCREEN_COPY } from '../data/cxAssessment.js'

const ACCENT = ACCENTS.cx

export default function CxAssessment() {
  const [searchParams] = useSearchParams()
  const isSample = searchParams.get('view') === 'sample'

  // Progress is saved while answering, so "Save and exit" resumes at the same question.
  const { step, setStep, profile, setProfile, answers, setAnswers, qIndex, setQIndex, resumed, setResumed, startOver } =
    useAssessmentProgress('cx', isSample ? { profile: sampleProfile, answers: sampleAnswers } : null, migrateCxProgress)
  usePageTitle('CX Maturity Assessment | Radiant AI')

  useEffect(() => { window.scrollTo(0, 0) }, [step])

  const trackLabel = profile ? roles.find(r => r.key === profile.role)?.track : ''

  const questions = useMemo(() => {
    if (!profile) return []
    return getCxQuestions(profile.role).map(q => ({
      ...q,
      sectionLabel: sectionMeta[q.section].label,
      accent: sectionMeta[q.section].accent,
      trackLabel,
    }))
  }, [profile, trackLabel])

  const reset = startOver

  return (
    <div className="rd-assessment bg-brand-dark min-h-screen">
      {/* Full marketing nav only on results; while answering, a stripped header with exit */}
      {step === 'results' ? <Navbar /> : <AssessmentHeader exitLabel={step === 'questions' ? 'Save and exit' : 'Exit'} />}
      <main className="pt-28 pb-28 lg:pt-36 lg:pb-36 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgb(var(--rd-purple) / calc(0.1 * var(--rd-glow-strength))) 0%, transparent 55%)' }} />
        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">

          {step === 'profile' && (
            <ProfileForm
              roles={roles}
              departments={departments}
              accent={ACCENT}
              onSubmit={(p) => { setProfile(p); setQIndex(0); setStep('questions') }}
            />
          )}

          {step === 'questions' && resumed && (
            <div role="status" className="max-w-2xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 text-[13px] text-text-secondary bg-surface border border-line">
              <span>Welcome back. You're picking up where you left off.</span>
              <button onClick={startOver} className="font-display font-semibold text-ink/85 hover:text-ink underline underline-offset-4">Start over</button>
            </div>
          )}

          {step === 'questions' && (
            <QuestionRunner
              initialIndex={qIndex}
              onIndexChange={(i) => { if (i !== qIndex) setResumed(false); setQIndex(i) }}
              questions={questions}
              answers={answers}
              onAnswer={(id, score) => setAnswers(prev => ({ ...prev, [id]: score }))}
              onComplete={() => setStep('results')}
              onBackToStart={() => setStep('profile')}
              scaleHint={CX_SCREEN_COPY.questionHint}
            />
          )}

          {step === 'results' && profile && (
            <div className="space-y-5">
              <AssessmentResults kind="cx" profile={profile} answers={answers}
                onReviewAnswers={() => {
                  // Reopen at the first question answered "Don't know" (or not answered)
                  const first = questions.findIndex(q => q.scored !== false && typeof answers[q.id] !== 'number')
                  setQIndex(Math.max(first, 0))
                  setStep('questions')
                }} />
              <div className="flex justify-center pt-2 no-print">
                <button onClick={reset} className="flex items-center gap-2 text-text-muted hover:text-ink transition-colors text-sm font-display font-semibold">
                  <RotateCcw size={14} /> Retake the assessment
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
