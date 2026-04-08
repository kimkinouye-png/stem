'use client'

import { useState } from 'react'
import type { CaptureCard, CardStatus } from '@/lib/types'

interface Props {
  card: CaptureCard
  onUpdate: (id: string, updates: Partial<CaptureCard>) => void
}

const confidenceColor: Record<string, string> = {
  High: '#27ae60',
  Medium: '#f39c12',
  Low: '#c0392b',
}

export default function CaptureCardComponent({ card, onUpdate }: Props) {
  const [editing, setEditing] = useState(false)
  const [editNotes, setEditNotes] = useState(card.notes)

  const isRejected = card.status === 'rejected'
  const isApproved = card.status === 'approved'

  const handleAction = (status: CardStatus) => {
    onUpdate(card.id, { status })
  }

  const handleSaveNotes = () => {
    onUpdate(card.id, { notes: editNotes })
    setEditing(false)
  }

  return (
    <div style={{
      background: 'var(--card-bg)',
      border: `1px solid ${isApproved ? '#27ae60' : isRejected ? 'rgba(0,0,0,0.06)' : 'var(--border)'}`,
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      boxShadow: 'var(--card-shadow)',
      opacity: isRejected ? 0.5 : 1,
      transition: 'all 0.2s',
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
      }}>
        <div>
          <span style={{
            fontSize: 12,
            fontWeight: 500,
            color: 'rgba(26, 25, 23, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            {card.source}
          </span>
          <h4 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 18,
            marginTop: 4,
          }}>
            <a href={card.link} target="_blank" rel="noopener noreferrer">
              {card.title}
            </a>
          </h4>
        </div>
        <span style={{
          fontSize: 12,
          fontWeight: 600,
          color: confidenceColor[card.confidence],
          background: `${confidenceColor[card.confidence]}15`,
          padding: '3px 10px',
          borderRadius: 20,
          whiteSpace: 'nowrap',
        }}>
          {card.confidence}
        </span>
      </div>

      {/* Confidence note */}
      <p style={{
        fontSize: 12,
        color: 'rgba(26, 25, 23, 0.45)',
        marginBottom: 12,
        lineHeight: 1.5,
      }}>
        {card.confidence === 'High'
          ? 'High — draft the system prompt addition now.'
          : card.confidence === 'Medium'
          ? 'Medium — review at next session.'
          : 'Low — flag for discussion before it touches the prompt.'}
      </p>

      {/* Core insight */}
      <div style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4, color: 'rgba(26,25,23,0.7)' }}>
          Core Insight
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>{card.coreInsight}</p>
      </div>

      {/* Why it matters */}
      <div style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4, color: 'rgba(26,25,23,0.7)' }}>
          Why This Matters for Rose
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>{card.whyItMatters}</p>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {card.knowledgeAreas.map(area => (
          <span key={area} style={{
            fontSize: 12,
            background: 'var(--accent-light)',
            color: 'var(--accent)',
            padding: '3px 10px',
            borderRadius: 20,
          }}>
            {area}
          </span>
        ))}
      </div>

      {/* Notes */}
      {(card.notes || editing) && (
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4, color: 'rgba(26,25,23,0.7)' }}>
            Notes / Concerns
          </p>
          {editing ? (
            <div>
              <textarea
                value={editNotes}
                onChange={e => setEditNotes(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 60,
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontSize: 14,
                  fontFamily: 'var(--font-body)',
                  resize: 'vertical',
                }}
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button onClick={handleSaveNotes} style={smallBtnStyle('var(--accent)')}>Save</button>
                <button onClick={() => setEditing(false)} style={smallBtnStyle('transparent', true)}>Cancel</button>
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 14, lineHeight: 1.6, fontStyle: 'italic', color: 'rgba(26,25,23,0.6)' }}>
              {card.notes || 'None'}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div style={{
        display: 'flex',
        gap: 8,
        borderTop: '1px solid var(--border)',
        paddingTop: 16,
      }}>
        {card.status === 'pending' && (
          <>
            <button
              onClick={() => handleAction('approved')}
              style={actionBtnStyle('#27ae60')}
            >
              Approve
            </button>
            <button
              onClick={() => setEditing(true)}
              style={actionBtnStyle('var(--accent)')}
            >
              Edit
            </button>
            <button
              onClick={() => handleAction('rejected')}
              style={actionBtnStyle('#c0392b')}
            >
              Reject
            </button>
          </>
        )}
        {card.status === 'approved' && (
          <button
            onClick={() => handleAction('pending')}
            style={actionBtnStyle('rgba(26,25,23,0.4)')}
          >
            Undo
          </button>
        )}
        {card.status === 'rejected' && (
          <button
            onClick={() => handleAction('pending')}
            style={actionBtnStyle('rgba(26,25,23,0.4)')}
          >
            Restore
          </button>
        )}
      </div>
    </div>
  )
}

function actionBtnStyle(color: string): React.CSSProperties {
  return {
    padding: '6px 16px',
    fontSize: 13,
    fontWeight: 500,
    border: `1px solid ${color}`,
    borderRadius: 'var(--radius)',
    background: 'transparent',
    color: color,
    transition: 'all 0.15s',
  }
}

function smallBtnStyle(bg: string, ghost = false): React.CSSProperties {
  return {
    padding: '4px 12px',
    fontSize: 13,
    fontWeight: 500,
    border: ghost ? '1px solid var(--border)' : 'none',
    borderRadius: 'var(--radius)',
    background: ghost ? 'transparent' : bg,
    color: ghost ? 'var(--text)' : '#fff',
  }
}
