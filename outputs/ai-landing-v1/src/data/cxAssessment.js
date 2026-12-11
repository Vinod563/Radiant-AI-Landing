/**
 * CX Maturity Assessment: data + scoring engine.
 *
 * Pure logic, no React. Mirrors aiAssessment.js so the CX flow runs through the
 * same components. Executive track, shared items, scoring rules, stage copy,
 * caps, findings, next steps and the Results Check follow the Radiant CX
 * Maturity Assessment v2.0 draft (Nov 17, 2026). The Practitioner track still
 * uses its v1 items and copy until its own v2 review pass.
 * Role-adaptive: getCxQuestions(role) selects the 12 scored questions (+ R1).
 */

import { sectors, orgSizes, personalDomainBlocklist, scoreBarStyle } from './aiAssessment.js'

export { sectors, orgSizes, personalDomainBlocklist, scoreBarStyle }

// ── Profile config (spec §1, §3) ────────────────────────────────────────────

export const roles = [
  { key: 'exec', name: 'Executive', desc: 'C-Suite, VP, Director', track: 'Executive Track' },
  { key: 'practitioner', name: 'Practitioner', desc: 'CX, Research, Design, Service Ops', track: 'Practitioner Track' },
]

export const departments = [
  'Customer Experience / CX', 'Research & Insights', 'Marketing', 'Product / Digital',
  'Operations / Service', 'Sales', 'Enterprise / Cross-functional',
]

// ── Sections ────────────────────────────────────────────────────────────────

export const sections = [
  { key: 'Strategy', label: 'Strategy & Leadership', accent: '#91C46B' },
  { key: 'Insight', label: 'Insight & Understanding', accent: '#596AE0' },
  { key: 'Design', label: 'Design & Delivery', accent: '#F0974E' },
  { key: 'Culture', label: 'Culture & Accountability', accent: '#2DD4BF' },
]

export const sectionMeta = Object.fromEntries(sections.map(s => [s.key, s]))

// Results Check (v2 §4): asked after the 12 scored items, shown beside the
// stage, never part of any score. Kept out of `sections` so score bars and
// reports only ever list the four scored dimensions.
export const RESULTS_SECTION = { key: 'Results', label: 'Results Check', accent: '#94A3B8' }
sectionMeta.Results = RESULTS_SECTION

export const CX_ASSESSMENT_VERSION = '2.0'

// Comparison content (the "relative to CX leaders" positioning chart and the
// Early Movers / Progressing / CX Leaders groups) stays off until a segment has
// 30 opted-in responses (Beth, Dec 2026). Turn on only with real benchmark data.
export const CX_BENCHMARKS_ENABLED = false

// ── Question bank ───────────────────────────────────────────────────────────
// v2.0 (Radiant CX Maturity Assessment v2 draft, Nov 17 2026): Executive track
// and the items shared by both tracks. Each answer option builds on the one
// before it. Scores 1–5 are hidden from respondents (hideScores), and every
// item ends with a "Don't know" option that scores nothing.
// `sources` are shown under the "Why this matters" tip; `evidenceFit` is the
// internal rating from the v2 draft and is not shown to respondents.

export const DONT_KNOW = 'dk'
const opt = (...labels) => [
  ...labels.map((label, i) => ({ score: i + 1, label })),
  { score: DONT_KNOW, label: "Don't know", dontKnow: true },
]

const SRC = {
  xmExecs2022: { label: 'XM Institute, Executives and the State of XM, 2022', url: 'https://xminstitute.com/research/executives-state-of-xm-2022' },
  xmCxm2022: { label: 'XM Institute, State of CX Management, 2022', url: 'https://www.xminstitute.com/research/state-cx-management-2022' },
  xmCxm2023: { label: 'XM Institute, State of CX Management, 2023', url: 'https://qualtrics.com/m/www.xminstitute.com/wp-content/uploads/2023/04/XMI_RR-DS_StateofCXManagement-2023-2.pdf' },
  xmCxm2024: { label: 'XM Institute, State of CX Management, 2024', url: 'https://xminstitute.com/research/state-cx-management-2024' },
  xmHr: { label: "XM Institute, HR's Role in CX and Employee Engagement", url: 'https://xminstitute.com/research/hr-support-cx-ex' },
  gartnerGrowth2020: { label: 'Gartner, Growth Companies Collect More Customer Experience Data, 2020', url: 'https://www.gartner.com/en/newsroom/press-releases/2020-03-31-gartner-says-growth-companies-are-more-actively-collecting-customer-experience-data-than-nongrowth-companies' },
  gartnerVoc2025: { label: 'Gartner, research abstract on VoC collection methods, 2025', url: 'https://www.gartner.com/en/documents/5362963' },
  gartnerFeedback2024: { label: 'Gartner, Improve Survey Response Rate by Showing How Feedback Is Used, 2024', url: 'https://www.gartner.com/en/documents/5269463' },
  mckThreeCs: { label: 'McKinsey, The Three Cs of Customer Satisfaction', url: 'https://mckinsey.com/capabilities/marketing-and-sales/our-insights/the-three-cs-of-customer-satisfaction-consistency-consistency-consistency' },
  mckCeoGuide: { label: 'McKinsey, The CEO Guide to Customer Experience', url: 'https://www.mckinsey.com/capabilities/operations/our-insights/the-ceo-guide-to-customer-experience' },
  nielsenUx: { label: 'Jakob Nielsen, Why and How to Execute UX', url: 'https://jakobnielsenphd.substack.com/p/why-how-to-execute-ux' },
  nngResearchOps: { label: 'Nielsen Norman Group, The State of ResearchOps', url: 'https://www.nngroup.com/articles/researchops-state-untapped/' },
  bainOuterLoop: { label: "Bain & Company, The Net Promoter System's Outer Loop", url: 'https://bain.com/insights/the-net-promoter-systems-outer-loop' },
  forresterFeedback2025: { label: 'Forrester, 2025 State of Feedback Management and CX Measurement (summary)', url: 'https://www.forrester.com/go?objectid=RES185115' },
  forresterCxIndex2024: { label: 'Forrester, 2024 US CX Index release', url: 'https://investor.forrester.com/node/16846' },
  hlsWhatCompaniesReward: { label: 'Harvard Law School Forum on Corporate Governance, What Companies Reward, 2026', url: 'https://corpgov.law.harvard.edu/2026/08/20/what-companies-reward-the-changing-mix-of-metrics-in-executive-incentive-pay/' },
  gallupQ12: { label: 'Gallup, Q12 Meta-Analysis', url: 'https://www.gallup.com/workplace/321725/gallup-q12-meta-analysis.aspx' },
  hbsServiceProfit: { label: 'HBS Working Knowledge, Heskett and Sasser on the service-profit chain', url: 'https://hbswk.hbs.edu/item/5884.html' },
}

const v2Items = [
  // Strategy & Leadership
  {
    id: 'S1', section: 'Strategy', title: 'CX Strategy', roles: ['all'],
    question: "Which best describes your organization's CX strategy?",
    options: opt(
      'No written CX strategy.',
      'Experience priorities are stated but not written down.',
      'A written strategy exists, draft or approved, but rarely shapes decisions.',
      'An approved strategy shapes how leadership sets priorities.',
      'The approved strategy shapes priorities and budget planning and is reviewed every year.',
    ),
    context: "A written strategy is different from a stated commitment to customers. Among executives who rate their organization's experience capability average or below, a lack of clear strategy is the obstacle named most often.",
    sources: [SRC.xmExecs2022], evidenceFit: 'Moderate',
  },
  {
    id: 'S2E', section: 'Strategy', title: 'Executive Accountability', roles: ['exec'],
    question: 'Who is accountable for customer experience, and how are they measured?',
    options: opt(
      'No one. Accountability is unclear or spread across teams.',
      'Leaders in service, marketing, IT, or other teams handle it informally.',
      'A senior leader owns part of the CX agenda, without a charter or budget.',
      'A senior leader owns CX with a clear charter, budget, and CX goals.',
      'That leader also has authority to act across departments, and CX goals are reviewed at the top level.',
    ),
    context: "When customer experience is everyone's priority, it is often no one's job. Organizations with less mature CX programs cite inconsistent executive buy-in far more often than mature ones, a 43-point gap in one study.",
    sources: [SRC.xmCxm2023], evidenceFit: 'Strong',
  },
  {
    id: 'S3E', section: 'Strategy', title: 'CX Investment', roles: ['exec'],
    question: 'How is customer experience improvement funded?',
    options: opt(
      'No dedicated CX funding.',
      'CX work is funded ad hoc from other budgets.',
      'Recurring CX funding exists but is not formally tracked.',
      'A formal CX budget has a named owner and regular reporting.',
      'Multi-year CX funding is tied to outcome targets and reviewed by senior leadership.',
    ),
    context: 'Budget shows what an organization believes about its customers. Unclear return on investment is the obstacle that most separates CX leaders from laggards, so funding and measurement need to travel together.',
    sources: [SRC.xmCxm2024], evidenceFit: 'Moderate',
  },
  // Insight & Understanding
  {
    id: 'I1', section: 'Insight', title: 'Voice of the Customer', roles: ['all'],
    question: 'How do you listen to customers across channels such as surveys, interviews, support contacts, reviews, social media, website and app feedback prompts, and usage data?',
    options: opt(
      'No systematic listening. We hear about problems through complaints.',
      'An occasional or annual survey is our main source.',
      'Several channels collect feedback, each reviewed separately.',
      'A managed program combines survey, support, digital, social, and usage data with regular review.',
      'Listening is continuous, combines all signals, and routes insights to owners automatically.',
    ),
    context: 'One channel rarely tells the whole story. Gartner found nearly 80% of growing organizations use customer surveys to collect CX data, compared with 58% of organizations that are not growing, yet service leaders rate surveys as less valuable than other listening methods, so surveys work best as one channel among several.',
    sources: [SRC.gartnerGrowth2020, SRC.gartnerVoc2025], evidenceFit: 'Moderate',
  },
  {
    id: 'I2E', section: 'Insight', title: 'Insight to Decision', roles: ['exec'],
    question: 'Does customer insight reach leaders before major decisions are made?',
    options: opt(
      'No. Decisions rely on operational and financial data alone.',
      'Insight is shared occasionally, usually after decisions are made.',
      'Leaders review CX data regularly, but it rarely changes decisions.',
      'Customer insight is a standard input to major decisions and has changed outcomes.',
      'Major customer-facing decisions require customer evidence before approval.',
    ),
    context: "The test of a listening program is the decisions it changes, not the data it collects. Forrester's 2025 survey finds organizations collect a lot of customer feedback and data but don't use it effectively.",
    sources: [SRC.forresterFeedback2025], evidenceFit: 'Moderate',
  },
  {
    id: 'I3', section: 'Insight', title: 'Predictive Insight', roles: ['all'],
    question: 'Can you see where customers will hit friction before they report it?',
    options: opt(
      'No. We learn about friction from complaints.',
      'We spot trends after the fact in survey or complaint data.',
      'Some teams link feedback with operational data to flag friction early.',
      'Leading indicators flag friction on priority journeys, and fixes are ranked by estimated impact.',
      'Predictive signals across journeys feed an impact-ranked improvement backlog.',
    ),
    context: 'Connecting what customers say with what they do moves a program from measuring experience to managing it. Even CX leaders name poor integration across systems as one of their top obstacles.',
    sources: [SRC.xmCxm2022], evidenceFit: 'Moderate',
  },
  // Design & Delivery
  {
    id: 'D1', section: 'Design', title: 'Journey Management', roles: ['all'],
    question: 'Which best describes how your key customer journeys are managed?',
    options: opt(
      'No key journeys are mapped.',
      'Some were mapped for past projects and are now outdated.',
      'Key journeys are mapped and current, with no named owner.',
      'Key journeys are current and owned, with an improvement backlog.',
      'Owned journeys also have metrics, funding, and regular reviews.',
    ),
    context: 'A journey map on a wall is documentation. A journey with an owner, metrics, and a backlog is management. In a survey of about 27,000 US consumers, McKinsey found journey satisfaction 30% more predictive of overall satisfaction than satisfaction with individual touchpoints.',
    sources: [SRC.mckThreeCs], evidenceFit: 'Strong',
  },
  {
    id: 'D2E', section: 'Design', title: 'End-to-End Ownership', roles: ['exec'],
    question: 'Does anyone own the full customer journey across departments, with authority to change how other teams work?',
    options: opt(
      'No. Each department manages its own touchpoints.',
      'Departments coordinate informally when problems get big enough.',
      'Journey teams or councils exist but can only advise.',
      'Named journey owners have a mandate that crosses departments.',
      'Journey owners have cross-department authority and the funding to match.',
    ),
    context: 'Customers experience the whole journey while organizations manage the parts. McKinsey finds customer journeys correlate more strongly with business outcomes than individual touchpoints do, and the hand-offs between departments are where many experience failures start.',
    sources: [SRC.mckCeoGuide], evidenceFit: 'Moderate',
  },
  {
    id: 'D3E', section: 'Design', title: 'Experience in Change Decisions', roles: ['exec'],
    question: 'Is customer experience input part of major decisions (new products, policies, or systems) before launch?',
    options: opt(
      'No. Changes launch and we handle customer fallout afterward.',
      'CX teams hear about changes late, mostly to help with messaging.',
      'Experience input is sought for some changes, depending on the leader.',
      'An experience review is a standard step for major changes.',
      'The experience review is a formal gate that can delay or change a launch.',
    ),
    context: 'Customers test every change, either before launch or after it. Testing before launch lowers the risk of shipping something that damages trust.',
    sources: [SRC.nielsenUx], evidenceFit: 'Moderate',
  },
  // Culture & Accountability
  {
    id: 'C1', section: 'Culture', title: 'CX Measurement', roles: ['all'],
    question: 'Which best describes how your CX metrics are used?',
    options: opt(
      'No consistent CX metrics exist.',
      'A score is reported, with no owner expected to act on it.',
      'Major touchpoints have metrics; some have owners, without targets.',
      'Journey and touchpoint metrics have named owners and targets.',
      'Owners and targets cascade from leadership to frontline and tie to business or mission outcomes.',
    ),
    context: "A score you report is a thermometer. A metric with an owner and a target is a steering wheel. Forrester's 2025 survey finds that much of the feedback organizations collect is never put to effective use, which is what ownership and targets are meant to fix.",
    sources: [SRC.forresterFeedback2025], evidenceFit: 'Moderate',
  },
  {
    id: 'C2E', section: 'Culture', title: 'Executive Scorecards', roles: ['exec'],
    question: "Do CX metrics appear in leaders' performance goals with real consequences?",
    options: opt(
      'No. Leaders are measured on financial and operational results only.',
      'Leaders see CX metrics, but they carry no weight.',
      'Some leaders choose to include CX measures in their goals.',
      'CX measures are standard in goals for customer-facing leaders.',
      'CX outcomes affect performance reviews and advancement for every senior leader.',
    ),
    context: 'What leaders are measured on shapes what the organization does. When public companies mix financial and nonfinancial incentive measures, the financial ones typically carry 70% to 75% of the payout.',
    sources: [SRC.hlsWhatCompaniesReward], evidenceFit: 'Moderate (commercial)',
  },
  {
    id: 'C3', section: 'Culture', title: 'Employee Experience', roles: ['all'],
    question: 'Do you measure employee experience and use it to improve customer experience?',
    options: opt(
      "No. Employee experience isn't measured, or results stay with HR.",
      'An engagement survey runs, separate from CX work.',
      'Employee and customer feedback are both reviewed, but separately.',
      'Frontline feedback on customer friction is collected routinely and feeds CX improvements.',
      'Employee and customer experience are measured together, linked, and owned jointly by HR and CX leaders.',
    ),
    context: "Customer experience is delivered by employees, so their experience is an input to CX, not a side topic. Gallup's meta-analysis of 736 studies across 347 organizations links employee engagement to customer loyalty and other outcomes, and XM Institute finds CX leaders have more engaged employees and measure employee feedback more often.",
    sources: [SRC.gallupQ12, SRC.xmHr], evidenceFit: 'Strong',
  },
  // Results Check (unscored)
  {
    id: 'R1', section: 'Results', title: 'Results Check', roles: ['all'], scored: false,
    question: 'Has CX work produced measurable business or mission results?',
    options: opt(
      'No measurable impact to date.',
      'Small or anecdotal improvements, nothing quantified.',
      'Improvements are documented in some areas.',
      'Significant results are documented across multiple journeys or functions.',
      'CX results are tracked as a primary driver of business or mission performance.',
    ),
    context: 'Your stage shows how mature your CX practice is. This question checks whether that practice has paid off. Forrester reports that organizations it classifies as customer-obsessed grew revenue 41% faster and profit 49% faster, with 51% better retention, but only 3% qualify.',
    sources: [SRC.forresterCxIndex2024], evidenceFit: 'Moderate (self-reported, correlational)',
  },
]

// PRACTITIONER TRACK: still the v1 items below, pending the second v2 review
// pass. The four v1 shared items (Q1, Q4, Q7, Q10) are kept here as
// practitioner-only so the Executive v2 rewrite doesn't change what
// practitioners see before their own pass is approved.
const v1PractitionerItems = [
  // Strategy & Leadership
  {
    id: 'Q1', section: 'Strategy', title: 'CX Strategy', roles: ['practitioner'],
    context: 'This is where most organizations discover their first gap. A written strategy is different from a stated commitment to customers.',
    question: 'Does your organization have a written CX strategy that leadership uses to guide decisions?',
    options: opt(
      'No. There is no formal CX strategy.',
      'Experience is seen as important, but nothing is written down.',
      "A draft exists but hasn't been approved yet.",
      'Yes. Leadership approved it and it guides our priorities.',
      "Yes. It's tied to budget planning and reviewed every year.",
    ),
  },
  {
    id: 'Q2P', section: 'Strategy', title: 'Improvement Prioritization', roles: ['practitioner'],
    context: 'Without a selection process, improvement resources go to whoever escalates loudest, not the friction that costs the most.',
    question: 'Do you have a clear process for deciding which experience improvements to pursue?',
    options: opt(
      'No process. Complaints or leadership requests decide what gets fixed.',
      "Informal criteria exist but aren't documented or applied consistently.",
      'A framework exists but teams use it inconsistently.',
      'A formal process weighing customer and organizational impact guides most decisions.',
      'A managed improvement portfolio, tracked for impact and reviewed by leadership.',
    ),
  },
  {
    id: 'Q3P', section: 'Strategy', title: 'Business Alignment', roles: ['practitioner'],
    context: 'Tie experience work to a number and an owner and it becomes a strategy.',
    question: 'Are CX initiatives tied to business or mission outcomes beyond satisfaction scores?',
    options: opt(
      'No. CX is treated as goodwill, with no defined value.',
      'CX is informally linked to business or mission goals.',
      'Some initiatives have business or mission targets.',
      'Most CX investments have measurable targets set at the start.',
      'CX outcomes are part of leadership scorecards and top-level reviews.',
    ),
  },
  // Insight & Understanding
  {
    id: 'Q4', section: 'Insight', title: 'Voice of the Customer', roles: ['practitioner'],
    context: 'Most organizations have more feedback than they can use and less understanding than they need.',
    question: 'Do you listen to customers across channels (surveys, interviews, support contacts, reviews, usage data) in a consistent way?',
    options: opt(
      'No systematic listening. We hear about problems through complaints.',
      'An occasional or annual survey is our main source.',
      'Several feedback channels exist, each reviewed separately.',
      'A managed program combines survey, support, and usage data with regular review.',
      'Always-on listening combines all signals and routes insights to owners automatically.',
    ),
  },
  {
    id: 'Q5P', section: 'Insight', title: 'Research Depth', roles: ['practitioner'],
    context: 'Surveys tell you what happened. Research tells you why. Most organizations are overweight on the first and starved of the second.',
    question: 'Beyond surveys, do you do qualitative research such as interviews, usability testing, or observation?',
    options: opt(
      'No qualitative research happens.',
      'Occasional interviews or tests, usually run by vendors.',
      'Major projects include qualitative research, but practice varies by team.',
      'A skilled research team runs mixed-methods work on a regular cadence.',
      'Research is a managed discipline with trained researchers, standards, and organization-wide demand.',
    ),
  },
  {
    id: 'Q6P', section: 'Insight', title: 'Insight Infrastructure', roles: ['practitioner'],
    context: 'Research that lives in a slide deck dies in a slide deck. Infrastructure is what makes insight cumulative.',
    question: 'Do teams have shared tools for storing and reusing research, such as a findings repository?',
    options: opt(
      'No shared tools. Findings sit in decks and inboxes and get lost.',
      "Some teams keep their own files. There's no shared system.",
      'A repository exists, but adoption is low and content goes stale.',
      'A maintained repository and research operations support most teams.',
      'A searchable, organization-wide repository and self-service tools make reuse the norm.',
    ),
  },
  // Design & Delivery
  {
    id: 'Q7', section: 'Design', title: 'Journey Management', roles: ['practitioner'],
    context: 'A journey map on a wall is documentation. A journey with an owner, metrics, and a backlog is management.',
    question: 'Are your key customer journeys mapped, kept current, and owned by someone?',
    options: opt(
      'No journeys are mapped.',
      'Some journeys were mapped for past projects and are now outdated.',
      'Key journeys are mapped, but no one owns them.',
      'Priority journeys have owners, current maps, and improvement backlogs.',
      'Every priority journey has an owner, metrics, funding, and regular reviews.',
    ),
  },
  {
    id: 'Q8P', section: 'Design', title: 'Design Practice', roles: ['practitioner'],
    context: 'Testing with customers before launch is cheaper than learning from them after. Every time.',
    question: 'Do teams prototype and test with customers before launching changes?',
    options: opt(
      'No. Changes are built and launched, and customers find the problems.',
      'Design methods are used occasionally, when a project leader insists.',
      'Prototyping and testing happen on some major digital projects.',
      'Testing with customers before launch is standard for customer-facing work.',
      'Human-centered design is embedded, and nothing major launches without customer evidence.',
    ),
  },
  {
    id: 'Q9P', section: 'Design', title: 'Closed Loop', roles: ['practitioner'],
    context: "Feedback that doesn't trigger action trains customers to stop giving it.",
    question: 'When feedback surfaces a problem, is there a process to fix both the individual case and the root cause?',
    options: opt(
      'No. Feedback is collected, and nothing systematic follows.',
      "Individual complaints get handled. Patterns aren't acted on.",
      'Individual customers get follow-up; root-cause fixes are rare.',
      'Individual follow-up happens, and systemic issues go to owners to fix.',
      'Fixes are tracked and funded, and customers hear what changed.',
    ),
  },
  // Culture & Accountability
  {
    id: 'Q10', section: 'Culture', title: 'CX Measurement', roles: ['practitioner'],
    context: 'A score you report is a thermometer. A measurement system that assigns ownership is a steering wheel.',
    question: 'Are your CX metrics assigned to owners who are expected to act on them?',
    options: opt(
      'No consistent CX metrics exist.',
      'A survey score is reported, and little happens because of it.',
      'Major touchpoints have metrics, but no one is accountable for moving them.',
      'Journey and touchpoint metrics have named owners and targets.',
      'Metrics cascade from leadership to frontline and tie to business or mission outcomes.',
    ),
  },
  {
    id: 'Q11P', section: 'Culture', title: 'Employee Enablement', roles: ['practitioner'],
    context: "Frontline employees can't deliver an experience the organization hasn't equipped them to deliver.",
    question: 'Can frontline employees resolve routine customer issues without escalating?',
    options: opt(
      'No. Staff follow scripts and escalate anything unusual.',
      'Training covers process steps only.',
      'Some teams can resolve issues, but policy and tools limit most.',
      'Frontline staff have the training, context, and authority to resolve most issues.',
      'Everyone is trusted to act, and employee experience is managed to improve CX.',
    ),
  },
  {
    id: 'Q12P', section: 'Culture', title: 'Insight in the Routine', roles: ['practitioner'],
    context: "Culture isn't what the values poster says. It's what teams do on an ordinary Tuesday.",
    question: 'Do teams use customer insight in their regular planning and reviews?',
    options: opt(
      'Most teams never see customer insight in their normal work.',
      'Insight shows up in occasional all-hands or annual planning.',
      "Some teams review customer data routinely. Most don't.",
      'Customer insight is a standing part of planning for most customer-facing teams.',
      "Customer evidence shapes all planning, and every team knows its customers' problems.",
    ),
  },
]

export const questionBank = [...v2Items, ...v1PractitionerItems]
const byId = Object.fromEntries(questionBank.map(q => [q.id, q]))

// ── Question selection (v2 §2, Tracks) ──────────────────────────────────────
// Explicit item list per track, presented dimension by dimension, with the
// unscored Results Check (R1) last. Every item hides its 1–5 score.

const TRACK_ITEMS = {
  exec: ['S1', 'S2E', 'S3E', 'I1', 'I2E', 'I3', 'D1', 'D2E', 'D3E', 'C1', 'C2E', 'C3', 'R1'],
  // v1 list until the practitioner v2 pass (adds I3, C3, R1; retires Q6P, Q12P)
  practitioner: ['Q1', 'Q2P', 'Q3P', 'Q4', 'Q5P', 'Q6P', 'Q7', 'Q8P', 'Q9P', 'Q10', 'Q11P', 'Q12P'],
}

const sectionOrder = ['Strategy', 'Insight', 'Design', 'Culture']

export function getCxQuestions(role) {
  const ids = TRACK_ITEMS[role] || TRACK_ITEMS.exec
  return ids.map(id => ({ ...byId[id], hideScores: true }))
}

const isScored = q => q.scored !== false && sectionOrder.includes(q.section)

// ── Stages (v2 §6) ──────────────────────────────────────────────────────────
// Overall 1–5 average → five-stage ladder: below 1.6 Reactive; 1.6–2.59
// Listening; 2.6–3.59 Managing; 3.6–4.59 Anticipating; 4.6+ Embedded.
// v1 ranges kept until benchmark data exists (owner decision 12).

const STAGES = [
  { max: 1.6, key: 'reactive' },
  { max: 2.6, key: 'listening' },
  { max: 3.6, key: 'managing' },
  { max: 4.6, key: 'anticipating' },
  { max: Infinity, key: 'embedded' },
]

export const stages = {
  reactive: {
    name: 'Reactive', index: 1, short: 'Complaints drive change',
    tagline: 'No systematic listening. Experience improves when something breaks.',
    description: 'Experience improves when something breaks. Listening relies mostly on complaints, there is no written strategy or clear owner, and metrics, where they exist, have no owners. The first move is structure: a named owner, a short list of outcomes, and deliberate listening on the highest-volume journeys.',
  },
  listening: {
    name: 'Listening', index: 2, short: 'Feedback flows, action lags',
    tagline: 'Feedback is flowing. Acting on it is the ceiling.',
    description: 'Feedback comes in through surveys and other channels, but it rarely changes decisions. Journeys may have been mapped once, and metrics are reported without owners or targets. The next move is the link from insight to action: owners for key journeys and a route from feedback to a fix.',
  },
  managing: {
    name: 'Managing', index: 3, short: 'CX works in pockets',
    tagline: 'CX works in pockets. Spreading it is the stall point.',
    description: 'CX works in parts of the organization. Key journeys are mapped and current, some decisions use customer evidence, and some metrics have owners. The next move is spreading what works: consistent prioritization, funding, and accountability beyond the teams already doing it.',
  },
  anticipating: {
    name: 'Anticipating', index: 4, short: 'Signals predict friction',
    tagline: 'Signals predict friction. Impact drives prioritization.',
    description: 'The organization links feedback with operational data to spot friction early and ranks fixes by expected impact. Journeys have owners, metrics have targets, and customer evidence is a standard input to decisions. The risk is that activity outpaces governance, so keep ownership and prioritization rigorous as the program grows.',
  },
  embedded: {
    name: 'Embedded', index: 5, short: 'Customer-first by default',
    tagline: 'Customer-first by default. Compounding the advantage.',
    description: 'Customer evidence shapes planning, design, and leadership goals by default, and the loop from signal to fix to measured result runs across journeys. The risk is drift: models that go stale and reviews that become routine. Keep the link to outcomes current and keep showing customers what changed.',
  },
}

export const TOTAL_STAGES = 5

/** Ladder rows for the staircase visuals: [{ index, key, name, tagline }] */
export const STAGE_LADDER = Object.entries(stages)
  .map(([key, s]) => ({ index: s.index, key, name: s.name, tagline: s.short }))
  .sort((a, b) => a.index - b.index)

// ── Results-screen copy (v2 §2 screen copy, §5 rules, §6 caps) ──────────────

export const CX_SCREEN_COPY = {
  questionHint: "Choose the statement closest to how things work today. If you're not sure, choose Don't know.",
  singleRespondentNote: "These results reflect one person's view of the organization. They are most useful as a starting point for conversation with colleagues.",
  lowConfidenceNote: "You answered Don't know to several questions. Results may be less reliable; consider asking a colleague who knows these areas.",
  // Fewer than 9 of 12 answered (Beth, Dec 2026). Shown in place of the stage card.
  stageWithheldTitle: "We can't place you on a stage yet.",
  stageWithheldBody: (answered, total, needed) =>
    `You answered ${answered} of ${total} scored questions, and we need at least ${needed} for a reliable result. You can go back and answer the ones you skipped, or review the dimension results we can show you now.`,
  notEnoughAnswers: 'Not enough answers to score',
  reportRequest: "We'll email a PDF of these results to you. Your answers stay confidential.",
}

const CAP_MESSAGE = {
  // I3 cap (Beth, Dec 2026): works whether the uncapped average landed in Anticipating or Embedded.
  anticipating: `Your overall scores are higher than the Managing stage. What holds you here is one answer: ${byId.I3.title}. Anticipating and Embedded both depend on seeing friction before customers report it. Until that capability is in place, Managing is the more accurate picture of where you are, and it is also your fastest lever.`,
  embedded: 'Your overall score is in the Embedded range, but at least one dimension is below 4. Your stage is shown as Anticipating until every dimension reaches that level.',
}

const RESULTS_CHECK = {
  unproven: { label: 'Capability without proven payoff', message: 'Your practice is maturing, but results are not yet documented. Prioritize measurement: set a baseline on one journey and track it.' },
  ahead: { label: 'Results ahead of structure', message: 'Gains are real but may depend on a few people or projects. Formalize ownership and measurement so they last.' },
  match: { label: 'Results match your stage', message: 'Your documented results are in line with your practice maturity.' },
  unknown: { label: 'Unknown payoff', message: 'Not knowing whether CX work has paid off is itself a finding. Start by agreeing on one outcome measure.' },
}

/** Results Check reading (v2 §6). Never affects the stage. */
export function resultsCheckReading(r1, stageIndex) {
  if (r1 === DONT_KNOW) return { key: 'unknown', ...RESULTS_CHECK.unknown }
  if (typeof r1 !== 'number' || !stageIndex) return null
  if (stageIndex >= 3 && r1 <= 2) return { key: 'unproven', ...RESULTS_CHECK.unproven }
  if (stageIndex <= 2 && r1 >= 4) return { key: 'ahead', ...RESULTS_CHECK.ahead }
  return { key: 'match', ...RESULTS_CHECK.match }
}

function mean(nums) {
  if (!nums.length) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}

/**
 * Scoring rules (v2 §5).
 * answers: { [questionId]: 1..5 | 'dk' }
 * questions: the list the respondent actually saw (from getCxQuestions)
 *
 * Returns the same shape as before plus v2 fields:
 *   sectionAverages  { [key]: number | null }  null = "Not enough answers" (< 2 of 3)
 *   overall          number | null              null = fewer than 9 of 12 answered
 *   stage, stageKey  null when overall is null (only dimension results are shown)
 *   rawStageKey      stage before caps
 *   cap              { from, message } | null
 *   dontKnowCount, lowConfidence (3+ Don't know on scored items)
 *   resultsCheck     reading for R1, or null if R1 wasn't asked
 */
export function scoreCx(answers, questions) {
  const scoredQs = questions.filter(isScored)
  const num = id => (typeof answers[id] === 'number' ? answers[id] : null)

  const sectionAverages = {}
  for (const sectionKey of sectionOrder) {
    const inSection = scoredQs.filter(q => q.section === sectionKey)
    const scores = inSection.map(q => num(q.id)).filter(s => s !== null)
    const minNeeded = Math.min(2, inSection.length)
    sectionAverages[sectionKey] = inSection.length && scores.length >= minNeeded ? mean(scores) : null
  }

  const all = scoredQs.map(q => num(q.id)).filter(s => s !== null)
  const minOverall = Math.max(scoredQs.length - 3, 1) // 9 of 12
  const overall = all.length >= minOverall ? mean(all) : null
  const dontKnowCount = scoredQs.filter(q => answers[q.id] === DONT_KNOW).length
  // "Don't know" counts as unanswered for the 9-of-12 rule

  let stageKey = null
  let rawStageKey = null
  let cap = null
  if (overall !== null) {
    rawStageKey = (STAGES.find(s => overall < s.max) || STAGES[STAGES.length - 1]).key
    stageKey = rawStageKey
    const askedI3 = scoredQs.some(q => q.id === 'I3') // v1 practitioner list has no I3
    const i3 = num('I3')
    if (askedI3 && (stageKey === 'anticipating' || stageKey === 'embedded') && !(i3 >= 4)) {
      cap = { from: rawStageKey, message: CAP_MESSAGE.anticipating }
      stageKey = 'managing'
    } else if (stageKey === 'embedded' && sectionOrder.some(k => !(sectionAverages[k] >= 4))) {
      cap = { from: rawStageKey, message: CAP_MESSAGE.embedded }
      stageKey = 'anticipating'
    }
  }
  const stage = stageKey ? stages[stageKey] : null
  const askedR1 = questions.some(q => q.id === 'R1')

  return {
    sectionAverages, overall, stage, stageKey, rawStageKey, cap,
    answeredCount: all.length, scoredTotal: scoredQs.length, minForStage: minOverall,
    dontKnowCount, lowConfidence: dontKnowCount >= 3,
    resultsCheck: askedR1 ? resultsCheckReading(answers.R1, stage?.index) : null,
    version: CX_ASSESSMENT_VERSION,
  }
}

// ── Strengths and focus areas (v2 §5 rules 6–9, §6 copy) ────────────────────
// Each line describes only practices the respondent's track asks about.
// title = the copy column it came from, so reports read "Dimension: Strength".

const FINDINGS_COPY = {
  exec: {
    strength: {
      Strategy: 'Leadership has a written CX strategy, a named owner, and dedicated funding.',
      Insight: 'Listening spans channels, insight reaches leaders before decisions, and data links customer signals to friction early.',
      Design: 'Key journeys have owners with authority across departments, and experience review happens before launch.',
      Culture: "CX metrics have owners and targets, appear in leaders' goals, and employee experience is measured alongside customer experience.",
    },
    foundational: {
      Strategy: 'There is no written CX strategy, clear owner, or dedicated funding yet, so experience decisions happen without a shared framework.',
      Insight: 'Listening relies on complaints or a single survey, and customer insight rarely reaches decisions.',
      Design: 'Journeys are unmapped or outdated, no one owns them end to end, and customers find problems after launch.',
      Culture: 'CX metrics lack owners, leaders are not measured on them, and employee experience sits apart from CX.',
    },
    development: {
      Strategy: 'Pieces are in place, but strategy, ownership, and funding are not yet connected. A strategy without an accountable owner and a budget stays a document.',
      Insight: 'Feedback arrives through several channels but is reviewed separately and seldom changes decisions.',
      Design: 'Journeys are mapped, but owners can only advise, and experience input before launch depends on the leader.',
      Culture: 'Metrics are reported and some leaders adopt CX goals, but consequences are uneven and employee and customer feedback stay separate.',
    },
  },
  // v1 copy until the practitioner v2 pass
  practitioner: {
    strength: {
      Strategy: "Leadership has made experience a stated, funded priority with clear direction. That's the starting condition for everything else, and a lot of organizations still don't have it.",
      Insight: "Listening systems and research practice give you evidence most organizations at your stage don't have. That removes the most common excuse for customer-blind decisions.",
      Design: "Journeys are managed, design methods are in use, and feedback triggers action. That's execution capability, not just intent.",
      Culture: "Metrics connect to owners and employees are equipped to act. That's the foundation that makes improvement stick instead of depending on hero effort.",
    },
    foundational: {
      Strategy: 'Experience decisions are being made without a framework. Resources go to whoever escalates loudest, not where customer and business value actually is.',
      Insight: 'No systematic listening and no research practice. What leadership knows about customers is anecdote and assumption, and every decision inherits that.',
      Design: 'No journeys mapped, no design practice, no closed loop. Customers find the problems after launch, and the organization pays retail to fix them.',
      Culture: 'No metrics framework, no ownership, no enablement. Experience is what happens by accident, and the frontline has neither the tools nor the authority to change it.',
    },
    development: {
      Strategy: "There's a document. Priorities still shift and ownership is unclear. Without accountability and funding attached, a strategy is just a starting point.",
      Insight: 'Data comes in through surveys and support channels, then pools in silos. The gap between what the organization knows and what it acts on is where value leaks.',
      Design: "Journeys were mapped once and fixes happen when escalations force them. Without owners and a repeatable process, gains don't stick and don't spread.",
      Culture: 'Scores are reported and nothing changes because of them. Until metrics connect to owners, targets, and decisions, the culture treats CX as reporting, not responsibility.',
    },
  },
}

// Every dimension at 3.5 or higher: v2 rule 7 still names the lowest one as the
// focus area (Beth, Dec 2026). The next step for that dimension follows as normal.
const lowestButStrong = (key, score) =>
  `${key2label(key)} is your lowest score at ${score.toFixed(1)}, and it is still a strength. At this level the focus area is less about fixing a gap and more about where the next gain is. Organizations that move from here treat their lowest dimension as the one to scale, not the one to repair.`

const FINDING_TITLE = { strength: 'Strength', foundational: 'Foundational gap', development: 'Development gap', lowest: 'Lowest-scoring dimension' }

/** Dimensions with a score, ordered by score; ties keep Strategy, Insight, Design, Culture order. */
function rankedDims(sectionAverages, dir) {
  return sectionOrder
    .map((key, i) => ({ key, i, score: sectionAverages[key] }))
    .filter(e => typeof e.score === 'number')
    .sort((a, b) => (dir === 'desc' ? b.score - a.score : a.score - b.score) || a.i - b.i)
}

export function buildCxFindings(sectionAverages, role = 'exec') {
  const copy = FINDINGS_COPY[role] || FINDINGS_COPY.exec
  const asc = rankedDims(sectionAverages, 'asc')
  const lowest = asc[0]

  const focus = asc.filter(e => e.score < 3.5).slice(0, 2)
  if (lowest && !focus.some(e => e.key === lowest.key)) focus.unshift(lowest)

  const strengths = rankedDims(sectionAverages, 'desc')
    .filter(e => e.score >= 3.5 && !focus.some(f => f.key === e.key))
    .slice(0, 2)
    .map(e => ({ key: e.key, section: key2label(e.key), kind: 'strength', title: FINDING_TITLE.strength, body: copy.strength[e.key] }))

  const gaps = focus.map(e => {
    const kind = e.score < 2.0 ? 'foundational' : e.score < 3.5 ? 'development' : 'lowest'
    const body = kind === 'lowest' ? lowestButStrong(e.key, e.score) : copy[kind][e.key]
    return { key: e.key, section: key2label(e.key), kind, title: FINDING_TITLE[kind], body }
  })

  // v2 always names a focus area, so the old "solid across the board" fallback is gone.
  return { strengths, gaps, fallback: null }
}

/**
 * One reading per dimension, in the fixed order Strategy, Insight, Design,
 * Culture, for the report's dimension-by-dimension findings. Focus areas reuse
 * the gap wording from buildCxFindings; every other dimension takes the copy
 * for its score band (3.5+ strength, 2.0-3.4 development, under 2.0 foundational).
 * Unscored dimensions (too few answers) come back with scored: false.
 */
export function cxDimensionReads(sectionAverages = {}, role = 'exec') {
  const copy = FINDINGS_COPY[role] || FINDINGS_COPY.exec
  const { gaps } = buildCxFindings(sectionAverages, role)
  return sectionOrder.map(key => {
    const score = sectionAverages[key]
    const label = key2label(key)
    if (typeof score !== 'number') return { key, label, scored: false, focus: false, title: CX_SCREEN_COPY.notEnoughAnswers, body: '' }
    const gap = gaps.find(g => g.key === key)
    if (gap) return { key, label, score, scored: true, focus: true, kind: gap.kind, title: gap.title, body: gap.body }
    const kind = score >= 3.5 ? 'strength' : score < 2.0 ? 'foundational' : 'development'
    return { key, label, score, scored: true, focus: false, kind, title: FINDING_TITLE[kind], body: copy[kind][key] }
  })
}

/** Opening line for the dimension-by-dimension findings: names the focus areas, lowest first. */
export function cxDimensionReadsIntro(reads = []) {
  const focus = reads.filter(d => d.focus).sort((a, b) => a.score - b.score).map(d => d.label)
  const others = reads.filter(d => d.scored && !d.focus).length
  const names = focus.length > 1 ? `${focus.slice(0, -1).join(', ')} and ${focus[focus.length - 1]}` : focus[0]
  const NUM = { 1: 'one', 2: 'two', 3: 'three' }
  const lead = `${names} ${focus.length > 1 ? 'are your focus areas' : 'is your focus area'}, where effort will move the overall result most.`
  const rest = others ? ` The other ${others === 1 ? 'dimension is' : `${NUM[others] || others} dimensions are`} read here for context.` : ''
  return focus.length ? lead + rest : ''
}

// ── Next step, keyed to the lowest dimension after the tie rule (v2 §6) ─────
// No call to action to Radiant services in `text` (owner decision 11).

const NEXT_STEP = {
  Strategy: { chat: 'Align our leadership on three CX outcomes', text: 'Align leaders on three CX outcomes. Hold a half-day working session to name three specific experience outcomes, each with an owner, a measure, and a timeline.' },
  Insight: { chat: 'Run a 60-day CX listening audit', text: 'Run a 60-day listening audit. Map every channel where customer signal arrives, who sees it, and what it changed in the last year.' },
  Design: { chat: 'Help us manage one priority customer journey end to end', text: 'Manage one high-volume journey end to end, with a named owner, a current map, a prioritized backlog, and a closed feedback loop.' },
  Culture: { chat: 'Connect our CX metrics to owners and targets', text: "Connect one CX metric to one owner and one target before the next reporting cycle, then diagnose why scores haven't driven action." },
}

/** Lowest-scoring dimension with a score; ties resolve Strategy, Insight, Design, Culture. */
export function weakestSection(sectionAverages = {}) {
  const lowest = rankedDims(sectionAverages, 'asc')[0]
  return lowest ? { key: lowest.key, score: lowest.score } : { key: sectionOrder[0], score: 0 }
}

export function recommendCxNextStep(sectionAverages) {
  const { key } = weakestSection(sectionAverages)
  return { section: key2label(key), key, ...NEXT_STEP[key] }
}

// ── Competitive positioning (spec §3, composite indices) ────────────────────
// Strategic Maturity = mean(Strategy, Insight); Execution Readiness =
// mean(Design, Culture); both /100. The dot's diagonal (x+y)/2 equals
// overall/5, so it always lands in the band matching the computed stage.
// Bands: Stage 1-2 Early Movers, Stage 3 Progressing, Stage 4-5 CX Leaders.

export function cxPositioningRead({ sectionAverages = {}, stageIndex } = {}) {
  const x = ((sectionAverages.Design || 0) + (sectionAverages.Culture || 0)) / 2 / 5
  const y = ((sectionAverages.Strategy || 0) + (sectionAverages.Insight || 0)) / 2 / 5
  const sIdx = stageIndex ?? (((x + y) / 2 < 0.52) ? 2 : ((x + y) / 2 < 0.72) ? 3 : 4)
  const group = sIdx <= 2 ? 'early' : sIdx === 3 ? 'progress' : 'leaders'
  const weakestLabel = key2label(weakestSection(sectionAverages).key)
  const bandText = group === 'early'
    ? "You're in the Early Movers group (Stage 1-2), where most organizations begin. The priority is a written CX strategy, a named owner, and systematic listening before scaling improvement work."
    : group === 'progress'
      ? `You're in the Progressing group (Stage 3). The move toward CX Leadership now depends on strengthening ${weakestLabel} and scaling what works beyond the pockets where it lives.`
      : "You're in or near the CX Leaders group (Stage 4-5). The focus shifts to compounding the advantage: predictive signals, experience metrics in executive goals, and governance that keeps prioritization honest as the program scales."
  const tilt = y - x > 0.15
    ? ' Strategy is running well ahead of execution, which means the constraint is organizational, not conceptual.'
    : x - y > 0.15
      ? ' Execution is running ahead of strategy: anchor the improvement work in a written CX strategy and named outcomes so effort goes where the value is.'
      : ' Strategy and execution are closely balanced.'
  return {
    x, y,
    execPct: Math.round(x * 100),
    stratPct: Math.round(y * 100),
    group,
    groupLabel: group === 'early' ? 'Early Movers' : group === 'progress' ? 'Progressing' : 'CX Leaders',
    stageRange: group === 'early' ? 'Stage 1-2' : group === 'progress' ? 'Stage 3' : 'Stage 4-5',
    meansText: bandText + tilt,
  }
}

/** Cluster layout for GartnerPositioningView, centered on each band's score range. */
export const CX_POSITION_CLUSTERS = [
  { id: 'early', label: 'Early Movers', sublabel: 'Stage 1-2', cx: 0.30, cy: 0.30, rd: 0.16, color: '#64748B' },
  { id: 'progress', label: 'Progressing', sublabel: 'Stage 3', cx: 0.62, cy: 0.62, rd: 0.13, color: '#2DD4BF' },
  { id: 'leaders', label: 'CX Leaders', sublabel: 'Stage 4-5', cx: 0.86, cy: 0.86, rd: 0.12, color: null },
]

function key2label(key) {
  return sectionMeta[key]?.label || key
}

// ── Sample report (spec §7) ─────────────────────────────────────────────────
// Meridian Outfitters, fictional. Used by /assessment/cx?view=sample. With three
// whole-number answers per dimension the averages land at 3.3 / 3.7 / 2.7 / 1.7
// (spec: 3.4 / 3.7 / 2.9 / 1.8), which keeps the same stage (Managing), the same
// bands per dimension, and the same weakest dimension (Culture & Accountability).

export const sampleProfile = {
  role: 'exec', fullName: 'Morgan Ellis', workEmail: 'mellis@meridian-outfitters.com',
  companyName: 'Meridian Outfitters', sector: 'Retail & Consumer', orgSize: '2,000-10,000',
  department: 'Customer Experience / CX',
}

export const sampleAnswers = {
  S1: 4, S2E: 3, S3E: 3, // Strategy 3.3
  I1: 4, I2E: 4, I3: 3, // Insight 3.7
  D1: 3, D2E: 3, D3E: 2, // Design 2.7
  C1: 2, C2E: 2, C3: 1, // Culture 1.7
  R1: 3, // Results Check: "Results match your stage"
}
