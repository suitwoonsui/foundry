import { NextRequest, NextResponse } from 'next/server';
import { getCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export function withApiHandler<T>(
  handler: (req: NextRequest) => Promise<T>
) {
  return async (request: NextRequest): Promise<NextResponse> => {
    if (request.method === 'OPTIONS') return handleCorsPreflight(request);

    const headers = new Headers(getCorsHeaders(request));

    try {
      const result = await handler(request);
      if (result instanceof NextResponse) return result;
      return NextResponse.json(result as any, { headers });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      return NextResponse.json({ success: false, error: message }, { status: 500, headers });
    }
  };
}

