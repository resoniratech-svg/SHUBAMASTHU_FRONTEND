import type { RequestInterceptor } from '../client';

export function createCorrelationIdInterceptor(headerName = 'X-Request-Id'): RequestInterceptor {
  return (url, init) => {
    const headers = new Headers(init.headers);
    if (!headers.has(headerName)) {
      headers.set(headerName, `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
    }
    return [url, { ...init, headers }];
  };
}
