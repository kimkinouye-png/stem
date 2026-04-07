'use client'

import type { AppView } from '@/lib/types'

interface Props {
  view: AppView
  onViewChange: (view: AppView) => void
  cardCount: number
  approvedCount: number
}

export default function Header({ view, onViewChange, cardCount, approvedCount }: Props) {
  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: '8px 20px',
    fontSize: 14,
    fontWeight: 500,
    border: 'none',
    borderRadius: 'var(--radius)',
    background: active ? 'var(--accent)' : 'transparent',
    color: active ? '#fff' : 'var(--text)',
    transition: 'all 0.2s',
  })

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'var(--bg)',
      borderBottom: '1px solid var(--border)',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      maxWidth: 900,
      margin: '0 auto',
    }}>
      <h2 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 22,
      }}>
        Stem
      </h2>

      <nav style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={tabStyle(view === 'run')} onClick={() => onViewChange('run')}>
          Run
        </button>
        <button style={tabStyle(view === 'review')} onClick={() => onViewChange('review')}>
          Review
          {cardCount > 0 && (
            <span style={{
              marginLeft: 6,
              background: 'rgba(0,0,0,0.08)',
              borderRadius: 10,
              padding: '1px 7px',
              fontSize: 12,
            }}>
              {approvedCount}/{cardCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  )
}
