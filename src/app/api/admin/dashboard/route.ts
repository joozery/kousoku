import { NextResponse } from 'next/server';
import { getDashboardData } from '@/lib/dashboard';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    return NextResponse.json(await getDashboardData(searchParams.get('dateFrom'), searchParams.get('dateTo')));
  } catch (err) {
    console.error('[dashboard]', err);
    return NextResponse.json({ error: 'DB error' }, { status: 500 });
  }
}
