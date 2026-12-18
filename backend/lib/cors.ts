import { NextRequest, NextResponse } from 'next/server';

export function getCorsHeaders(request?: NextRequest): Record<string, string> {
  const allowedOrigin = process.env.CORS_ORIGIN || '*';

  let origin = allowedOrigin;
  if (allowedOrigin === '*' && request) {
    const requestOrigin = request.headers.get('origin');
    if (requestOrigin && (requestOrigin.includes('localhost') || requestOrigin.includes('127.0.0.1'))) {
      origin = requestOrigin;
    }
  }

  const defaultAllowHeaders = 'Content-Type, Authorization, X-Admin-Wallet, X-API-Key';
  const requestedHeaders = request?.headers.get('access-control-request-headers')?.trim();
  const allowHeaders = requestedHeaders || defaultAllowHeaders;

  const headers: Record<string, string> = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': allowHeaders,
  };

  if (origin !== '*') headers['Access-Control-Allow-Credentials'] = 'true';
  return headers;
}

export function handleCorsPreflight(request: NextRequest): NextResponse {
  return new NextResponse(null, { status: 204, headers: getCorsHeaders(request) });
}

