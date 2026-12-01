/**
 * A single assessment question rendered inline in the chat (no card box).
 * Answer by clicking an option, or by typing the number / answer text in the
 * chat input (handled in Chat.jsx). Once answered it goes inert and shows the pick.
 *
 * Props:
 *   card { kind, question, qIndex, total, answeredScore }
 *   onAnswer(qIndex, score, label)
 */
import { tone } from '../../theme/tokens'
import { OptionMarker, SourceLine } from './QuestionRunner'

export default function AssessmentQuestionCard({ card, onAnswer }) {
  const { question: q, qIndex, total, answeredScore } = card
  const answered = answeredScore != null
  const accent = tone(q.accent || '#91C46B')
  const pct = Math.round(((qIndex + (answered ? 1 : 0)) / total) * 100)

  return (
    <div>
      {/* Progress line */}
      <div className="flex items-center justify-between mb-2 text-[13px] font-display font-semibold">
        <span className="uppercase tracking-wider" style={{ color: accent }}>{q.sectionLabel}</span>
        <span className="text-text-secondary">Question {qIndex + 1} of {total}</span>
      </div>
      <div className="h-1 rounded-full bg-track overflow-hidden mb-4"
        role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={100}
        aria-valuenow={pct} aria-valuetext={`${pct}% complete, question ${qIndex + 1} of ${total}`}>
        <div className="h-full rounded-full transition-all duration-500" style={{ background: accent, width: `${pct}%` }} />
      </div>

      {q.title && (
        <div className="text-[13px] font-display font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>{q.title}</div>
      )}
      <h3 className="font-display font-bold text-ink text-lg lg:text-xl leading-[1.4] lg:leading-[1.4] tracking-normal mb-4">{q.question}</h3>


      <div role="radiogroup" aria-label={q.question} className="space-y-2.5">
        {q.options.map(opt => {
          const active = answeredScore === opt.score
          return (
            <button key={opt.score} role="radio" aria-checked={active}
              disabled={answered}
              onClick={() => { if (!answered) onAnswer(qIndex, opt.score, opt.label) }}
              className={`rd-option w-full text-left flex items-center gap-3.5 rounded-xl px-4 py-3 transition-all duration-200 min-h-[48px] ${answered ? 'cursor-default' : 'hover:-translate-y-px'} ${answered && !active ? 'opacity-40' : ''} ${opt.dontKnow ? '!mt-4' : ''}`}
              style={{ '--opt-accent': accent }}
            >
              <OptionMarker active={active} accent={accent} label={q.hideScores ? null : opt.score} />
              <span className={`text-base leading-relaxed ${opt.dontKnow ? 'italic' : ''} ${active ? 'text-ink font-medium' : 'text-text-primary'}`}>{opt.label}</span>
            </button>
          )
        })}
      </div>

      {/* Context below the options so the question and answers read together */}
      {q.context && (
        <div className="text-text-secondary text-sm leading-relaxed mt-4 max-w-2xl">
          <p><span className="font-semibold text-ink">Why this matters: </span>{q.context}</p>
          {q.sources?.length > 0 && <SourceLine sources={q.sources} className="mt-1 text-[13px]" />}
        </div>
      )}

      {!answered && (
        <p className="text-text-secondary text-[13px] mt-3">
          {q.hideScores
            ? "Tap an option above, or reply with the answer text. If you're not sure, choose Don't know."
            : <>Tap an option above, or reply with the number ({q.options.map(o => o.score).join('/')}) or the answer text.</>}
        </p>
      )}
    </div>
  )
}
