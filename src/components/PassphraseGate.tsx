'use client'

import { useState } from 'react'

interface Props {
  onSuccess: () => void
}

export default function PassphraseGate({ onSuccess }: Props) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)

    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passphrase: value }),
    })

    if (res.ok) {
      onSuccess()
    } else {
      setError(true)
      setLoading(false)
    }
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      position: 'relative',
      zIndex: 1,
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'var(--card-bg)',
        borderRadius: 'var(--radius-lg)',
        padding: '48px 40px',
        boxShadow: 'var(--card-shadow)',
        width: '100%',
        maxWidth: 400,
        textAlign: 'center',
      }}>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 32,
          marginBottom: 8,
        }}>
          Stem
        </h1>
        <p style={{
          color: 'rgba(26, 25, 23, 0.6)',
          fontSize: 14,
          marginBottom: 32,
        }}>
          Research intelligence for Rose
        </p>
        <input
          type="password"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Enter passphrase"
          autoFocus
          style={{
            width: '100%',
            padding: '12px 16px',
            border: `1px solid ${error ? '#c0392b' : 'var(--border)'}`,
            borderRadius: 'var(--radius)',
            fontSize: 15,
            fontFamily: 'var(--font-body)',
            outline: 'none',
            marginBottom: 16,
            background: error ? 'rgba(192, 57, 43, 0.04)' : 'transparent',
          }}
        />
        {error && (
          <p style={{ color: '#c0392b', fontSize: 13, marginBottom: 16 }}>
            Wrong passphrase. Try again.
          </p>
        )}
        <button
          type="submit"
          disabled={loading || !value}
          style={{
            width: '100%',
            padding: '12px 24px',
            background: 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius)',
            fontSize: 15,
            fontWeight: 500,
            opacity: loading || !value ? 0.5 : 1,
            transition: 'opacity 0.2s',
          }}
        >
          {loading ? 'Checking...' : 'Enter'}
        </button>
      </form>
    </div>
  )
}
