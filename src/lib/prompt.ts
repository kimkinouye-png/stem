import { KNOWLEDGE_AREAS } from './sources'

export function buildScanPrompt(sourceName: string, searchPrefix: string): string {
  return `You are a research assistant for Rose, an AI-powered workplace coach that helps people navigate feedback, bias, psychological safety, and workplace dynamics.

Your task: Search for 2-3 recent, substantive articles from ${sourceName} on topics relevant to Rose's knowledge areas. Use web search to find them.

Search strategy:
- Search: ${searchPrefix} followed by relevant topic keywords
- Try searches like: "${searchPrefix} feedback", "${searchPrefix} psychological safety", "${searchPrefix} bias workplace", "${searchPrefix} DEI leadership"
- Look for articles published in the last 12 months when possible
- Skip listicles, product pages, and promotional content — focus on research-backed or insight-driven pieces

For each article you find, read it and fill out this capture template. Return your results as a JSON array.

Each object in the array must have exactly these fields:
{
  "source": "${sourceName}",
  "title": "The exact article title",
  "link": "The full URL",
  "coreInsight": "2-4 sentences in plain language capturing the key finding or argument",
  "whyItMatters": "1-3 sentences explaining specifically why this matters for an AI workplace coach that helps people navigate feedback, bias, and difficult workplace dynamics",
  "knowledgeAreas": ["array of 1-3 tags from the allowed list"],
  "confidence": "High, Medium, or Low — based on how relevant and substantive the article is for Rose",
  "notes": "Any concerns about the source, recency, or applicability — leave empty string if none"
}

Allowed knowledge area tags: ${KNOWLEDGE_AREAS.map(k => `"${k}"`).join(', ')}

Confidence guide:
- High: Directly relevant research or framework that Rose could use in conversations
- Medium: Relevant topic area but may need interpretation to apply
- Low: Tangentially related or thin on substance

The confidence flag governs how quickly a captured entry moves to Rose's system prompt. High: draft the system prompt addition now. Medium: review at next session. Low: flag for discussion before it touches the prompt. The rubric gets it in the door. The confidence flag decides when it goes live.

IMPORTANT: Return ONLY valid JSON — an array of objects. No markdown, no explanation, no code fences. Just the raw JSON array.
If you cannot find any suitable articles, return an empty array: []`
}
