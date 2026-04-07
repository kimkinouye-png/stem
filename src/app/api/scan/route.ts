import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { SOURCES } from '@/lib/sources'
import { buildScanPrompt } from '@/lib/prompt'
import type { CaptureCard, KnowledgeArea, Confidence } from '@/lib/types'

const VALID_KNOWLEDGE_AREAS: string[] = [
  'Feedback frameworks',
  'Bias & microaggressions',
  'Intersectionality & equity',
  'Psychological safety',
  'Workplace dynamics',
  "Rose's voice/tone",
  'Ethics & safety guardrails',
]

const VALID_CONFIDENCE = ['High', 'Medium', 'Low']

export const maxDuration = 120 // allow up to 2 min for Vercel serverless

export async function POST() {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey || apiKey === 'your-api-key-here') {
    return NextResponse.json(
      { error: 'ANTHROPIC_API_KEY not configured' },
      { status: 500 }
    )
  }

  const client = new Anthropic({ apiKey })
  const allCards: CaptureCard[] = []
  let cardId = 1

  // Run searches in parallel — one Claude call per source
  const results = await Promise.allSettled(
    SOURCES.map(async (source) => {
      const prompt = buildScanPrompt(source.name, source.searchPrefix)

      const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        tools: [
          {
            type: 'web_search_20250305',
            name: 'web_search',
            max_uses: 10,
          } as any,
        ],
        messages: [
          { role: 'user', content: prompt },
        ],
      })

      // Extract the text response (last text block)
      const textBlocks = response.content.filter(
        (block): block is Anthropic.TextBlock => block.type === 'text'
      )
      const rawText = textBlocks.map(b => b.text).join('\n')

      // Parse JSON from the response — handle potential markdown fences
      let cleaned = rawText.trim()
      if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '')
      }

      let articles: any[]
      try {
        articles = JSON.parse(cleaned)
      } catch {
        // Try to find a JSON array in the text
        const match = cleaned.match(/\[[\s\S]*\]/)
        if (match) {
          articles = JSON.parse(match[0])
        } else {
          console.error(`Failed to parse response for ${source.name}:`, cleaned.slice(0, 200))
          return []
        }
      }

      if (!Array.isArray(articles)) return []

      return articles
    })
  )

  // Collect successful results into cards
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const article of result.value) {
        // Validate and normalize
        const knowledgeAreas = (article.knowledgeAreas || [])
          .filter((k: string) => VALID_KNOWLEDGE_AREAS.includes(k)) as KnowledgeArea[]

        const confidence = VALID_CONFIDENCE.includes(article.confidence)
          ? (article.confidence as Confidence)
          : 'Medium'

        if (!article.title || !article.link) continue

        allCards.push({
          id: String(cardId++),
          source: article.source || 'Unknown',
          title: article.title,
          link: article.link,
          coreInsight: article.coreInsight || '',
          whyItMatters: article.whyItMatters || '',
          knowledgeAreas: knowledgeAreas.length > 0 ? knowledgeAreas : ['Workplace dynamics'],
          confidence,
          notes: article.notes || '',
          status: 'pending',
        })
      }
    } else if (result.status === 'rejected') {
      console.error('Source scan failed:', result.reason?.message || result.reason)
    }
  }

  return NextResponse.json({ cards: allCards })
}
