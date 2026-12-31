import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const now = Date.now();
  return NextResponse.json(
    {
      utcMs: now,
      iso: new Date(now).toISOString(),
      timezone: 'Africa/Cairo',
      cairoOffsetMinutes: 120,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        Pragma: 'no-cache',
        Expires: '0',
      },
    }
  );
}
