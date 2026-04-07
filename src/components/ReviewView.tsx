'use client'

import { useState } from 'react'
import type { CaptureCard } from '@/lib/types'
import { exportApprovedCards } from '@/lib/export'
import CaptureCardComponent from './CaptureCard'

interface Props {
  cards: CaptureCard[]
  onUpdateCard: (id: string, updates: Partial<CaptureCard>) => void
}

export default function ReviewView({ cards, onUpdateCard }: Props) {
  const [copied, setCopied] = useState(false)

  if (cards.length === 0) {
    return (
      <div style={{ textAlign: 'center', paddingTop: 80 }}>
        <p style={{ color: 'rgba(26, 25, 23, 0.5)', fontSize: 15 }}>
          No articles yet. Run a scan first.
        </p>
      </div>
    )
  }

  const pending = cards.filter(c => c.status === 'pending')
  const approved = cards.filter(c => c.status === 'approved')
  const rejected = cards.filter(c => c.status === 'rejected')

  const handleExport = async () => {
    const text = exportApprovedCards(cards)
    if (!text) return
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      {/* Export bar */}
      {approved.length > 0 && (
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: 24,
        }}>
          <button
            onClick={handleExport}
            style={{
              padding: '8px 20px',
              fontSize: 14,
              fontWeight: 500,
              background: copied ? '#27ae60' : 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius)',
              transition: 'all 0.2s',
            }}
          >
            {copied ? 'Copied to clipboard' : `Export ${approved.length} approved`}
          </button>
        </div>
      )}

      {pending.length > 0 && (
        <section style={{ marginBottom: 40 }}>
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 20,
            marginBottom: 16,
          }}>
            Pending Review ({pending.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {pending.map(card => (
              <CaptureCardComponent key={card.id} card={card} onUpdate={onUpdateCard} />
            ))}
          </div>
        </section>
      )}

      {approved.length > 0 && (
        <section style={{ marginBottom: 40 }}>
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 20,
            marginBottom: 16,
            color: '#27ae60',
          }}>
            Approved ({approved.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {approved.map(card => (
              <CaptureCardComponent key={card.id} card={card} onUpdate={onUpdateCard} />
            ))}
          </div>
        </section>
      )}

      {rejected.length > 0 && (
        <section style={{ marginBottom: 40 }}>
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 20,
            marginBottom: 16,
            color: 'rgba(26, 25, 23, 0.4)',
          }}>
            Rejected ({rejected.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {rejected.map(card => (
              <CaptureCardComponent key={card.id} card={card} onUpdate={onUpdateCard} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
