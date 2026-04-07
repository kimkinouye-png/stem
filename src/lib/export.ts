import type { CaptureCard } from './types'

export function exportApprovedCards(cards: CaptureCard[]): string {
  const approved = cards.filter(c => c.status === 'approved')

  if (approved.length === 0) return ''

  const blocks = approved.map((card, i) => {
    const lines = [
      `--- Entry ${i + 1} ---`,
      ``,
      `Source: ${card.source}`,
      `Link / Citation: ${card.link}`,
      ``,
      `Core Insight:`,
      card.coreInsight,
      ``,
      `Why This Matters for Rose:`,
      card.whyItMatters,
      ``,
      `Knowledge Area: ${card.knowledgeAreas.join(', ')}`,
      `Confidence: ${card.confidence}`,
    ]

    if (card.notes) {
      lines.push(`Notes / Concerns: ${card.notes}`)
    }

    lines.push(``, `---`)
    return lines.join('\n')
  })

  const header = `STEM RESEARCH CAPTURE — ${new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })}\n${approved.length} approved entr${approved.length === 1 ? 'y' : 'ies'}\n`

  return header + '\n' + blocks.join('\n\n')
}
