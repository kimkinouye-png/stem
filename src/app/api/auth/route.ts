import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { passphrase } = await req.json()
  const expected = process.env.STEM_PASSPHRASE || 'stem'

  if (passphrase === expected) {
    return NextResponse.json({ ok: true })
  }

  return NextResponse.json({ error: 'Invalid passphrase' }, { status: 401 })
}
