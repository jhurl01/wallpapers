import { NextRequest, NextResponse } from 'next/server'
import { runFollowUpJob } from '@/lib/follow-up'

// This endpoint is called by Vercel Cron daily at 09:00 UTC.
// It is protected by a shared secret to prevent unauthorized triggering.
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  const token = authHeader?.replace('Bearer ', '')

  if (!token || token !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await runFollowUpJob()
    console.log('[cron] follow-up job complete:', result)
    return NextResponse.json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[cron] follow-up job failed:', err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

// Reject non-POST requests
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}
