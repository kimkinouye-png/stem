'use client'

import { useState } from 'react'
import type { AppView, CaptureCard, ScanStatus } from '@/lib/types'
import PassphraseGate from '@/components/PassphraseGate'
import Header from '@/components/Header'
import RunView from '@/components/RunView'
import ReviewView from '@/components/ReviewView'

export default function Home() {
  const [authenticated, setAuthenticated] = useState(false)
  const [view, setView] = useState<AppView>('run')
  const [cards, setCards] = useState<CaptureCard[]>([])
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle')
  const [scanError, setScanError] = useState<string | null>(null)

  if (!authenticated) {
    return <PassphraseGate onSuccess={() => setAuthenticated(true)} />
  }

  const handleScan = async () => {
    setScanStatus('scanning')
    setScanError(null)
    try {
      const res = await fetch('/api/scan', { method: 'POST' })
      if (!res.ok) throw new Error('Scan failed')
      const data = await res.json()
      setCards(data.cards)
      setScanStatus('done')
      setView('review')
    } catch (err: any) {
      setScanError(err.message || 'Something went wrong')
      setScanStatus('error')
    }
  }

  const handleUpdateCard = (id: string, updates: Partial<CaptureCard>) => {
    setCards(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c))
  }

  const approvedCards = cards.filter(c => c.status === 'approved')

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
      <Header
        view={view}
        onViewChange={setView}
        cardCount={cards.length}
        approvedCount={approvedCards.length}
      />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
        {view === 'run' ? (
          <RunView
            scanStatus={scanStatus}
            scanError={scanError}
            onScan={handleScan}
            cardCount={cards.length}
          />
        ) : (
          <ReviewView
            cards={cards}
            onUpdateCard={handleUpdateCard}
          />
        )}
      </main>
    </div>
  )
}
