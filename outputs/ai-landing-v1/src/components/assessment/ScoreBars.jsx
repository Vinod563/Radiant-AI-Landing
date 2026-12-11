import { motion } from 'framer-motion'
import { tone } from '../../theme/tokens'
import { scoreBarStyle, sections as aiSections } from '../../data/aiAssessment.js'

/**
 * Per-dimension score bars, shared by both assessments.
 * Props: sectionAverages { [sectionKey]: number 0..5 }
 *        sections [{ key, label }] (default: AI dimensions)
 *        notEnoughLabel  shown instead of a score when a dimension's average is null
 */
export default function ScoreBars({ sectionAverages, sections = aiSections, notEnoughLabel = 'Not enough answers' }) {
  return (
    <div className="mag-card p-8 lg:p-10">
      <span className="kicker mb-6">Scores by Dimension</span>
      <div className="space-y-6 mt-2">
        {sections.map(s => {
          // null = too few answers to score this dimension (CX v2: under 2 of 3)
          const insufficient = sectionAverages[s.key] === null
          const score = sectionAverages[s.key] || 0
          const { color: rawColor, label } = scoreBarStyle(score)
          const color = tone(rawColor)
          const pct = (score / 5) * 100
          return (
            <div key={s.key} className={insufficient ? 'opacity-60' : undefined}>
              <div className="flex items-center justify-between mb-2">
                <span className={`font-display font-semibold text-sm ${insufficient ? 'text-text-muted' : 'text-ink'}`}>{s.label}</span>
                {insufficient
                  ? <span className="text-xs font-semibold text-text-muted">{notEnoughLabel}</span>
                  : <span className="text-xs font-semibold" style={{ color }}>
                      {score ? score.toFixed(1) : '-'} · {label}
                    </span>}
              </div>
              <div className="h-2.5 rounded-full bg-track overflow-hidden">
                <motion.div className="h-full rounded-full"
                  initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ background: color }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
