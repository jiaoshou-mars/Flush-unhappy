export type FeedbackKind = 'funny' | 'healing' | 'easterEgg'
export type Phase = 'compose' | 'crumpling' | 'flushReady' | 'flushing' | 'result'
export type TipsCardKind = 'quote' | 'illustration' | 'letter'
export type ReceiptRarity = 'normal' | 'shiny' | 'hidden'

export type Feedback = {
  kind: FeedbackKind
  text: string
}

export type TipsCard = {
  kind: TipsCardKind
  title: string
  body: string
  accent: string
  imageUrl?: string
  imageAlt?: string
  fallbackImageUrl?: string
}

export type ReceiptMeta = {
  level: string
  pressure: number
  serial: string
  rarity: ReceiptRarity
  shareHint: string
}

export type FlushRecord = {
  id: string
  content: string
  category: string
  feedback: Feedback
  summary: string
  tipsCard: TipsCard
  receiptMeta: ReceiptMeta
  flushCount: number
  createdAt: string
}
