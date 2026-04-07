export type KnowledgeArea =
  | 'Feedback frameworks'
  | 'Bias & microaggressions'
  | 'Intersectionality & equity'
  | 'Psychological safety'
  | 'Workplace dynamics'
  | "Rose's voice/tone"
  | 'Ethics & safety guardrails'

export type Confidence = 'High' | 'Medium' | 'Low'

export type CardStatus = 'pending' | 'approved' | 'rejected'

export interface CaptureCard {
  id: string
  source: string
  title: string
  link: string
  coreInsight: string
  whyItMatters: string
  knowledgeAreas: KnowledgeArea[]
  confidence: Confidence
  notes: string
  status: CardStatus
}

export type AppView = 'run' | 'review'

export type ScanStatus = 'idle' | 'scanning' | 'done' | 'error'
