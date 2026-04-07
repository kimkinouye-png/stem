'use client'

import type { ScanStatus } from '@/lib/types'

interface Props {
  scanStatus: ScanStatus
  scanError: string | null
  onScan: () => void
  cardCount: number
}

const SOURCES = [
  { name: 'Harvard Business Review', domain: 'hbr.org' },
  { name: 'Catalyst', domain: 'catalyst.org' },
  { name: 'Center for Creative Leadership', domain: 'ccl.org' },
  { name: 'NeuroLeadership Institute', domain: 'neuroleadership.com' },
]

export default function RunView({ scanStatus, scanError, onScan, cardCount }: Props) {
  const isScanning = scanStatus === 'scanning'

  return (
    <div style={{ textAlign: 'center', paddingTop: 48 }}>
      <h1 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 36,
        marginBottom: 12,
      }}>
        Research Scan
      </h1>
      <p style={{
        color: 'rgba(26, 25, 23, 0.6)',
        maxWidth: 480,
        margin: '0 auto 40px',
        fontSize: 15,
      }}>
        Search {SOURCES.length} sources for recent articles on feedback, management, bias, DEI, psychological safety, and workplace dynamics. Claude reads each article and fills a capture template for your review.
      </p>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
        marginBottom: 40,
      }}>
        {SOURCES.map(s => (
          <span key={s.domain} style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '6px 14px',
            fontSize: 13,
            color: 'rgba(26, 25, 23, 0.7)',
          }}>
            {s.name}
          </span>
        ))}
      </div>

      <button
        onClick={onScan}
        disabled={isScanning}
        style={{
          padding: '14px 40px',
          fontSize: 16,
          fontWeight: 500,
          background: 'var(--accent)',
          color: '#fff',
          border: 'none',
          borderRadius: 'var(--radius)',
          opacity: isScanning ? 0.6 : 1,
          transition: 'all 0.2s',
          minWidth: 200,
        }}
      >
        {isScanning ? 'Scanning...' : scanStatus === 'done' ? 'Run Again' : 'Run Scan'}
      </button>

      {isScanning && (
        <p style={{
          marginTop: 24,
          color: 'rgba(26, 25, 23, 0.5)',
          fontSize: 14,
        }}>
          Searching sources and reading articles. This may take a minute or two.
        </p>
      )}

      {scanStatus === 'done' && cardCount > 0 && (
        <p style={{
          marginTop: 24,
          color: 'var(--accent)',
          fontSize: 14,
          fontWeight: 500,
        }}>
          Found {cardCount} article{cardCount !== 1 ? 's' : ''}. Switch to Review to see them.
        </p>
      )}

      {scanError && (
        <p style={{
          marginTop: 24,
          color: '#c0392b',
          fontSize: 14,
        }}>
          {scanError}
        </p>
      )}
    </div>
  )
}
