export class ApiError extends Error {
  status: number;
  data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export interface ApiClientConfig {
  baseUrl: string;
  getAuthToken?: () => string | null | undefined | Promise<string | null | undefined>;
  defaultHeaders?: Record<string, string>;
}

export type RequestInterceptor = (
  url: string,
  init: RequestInit,
) => Promise<[string, RequestInit]> | [string, RequestInit];

export function createApiClient(config: ApiClientConfig) {
  const interceptors: RequestInterceptor[] = [];

  async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const normalizedBase = config.baseUrl.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    let url = `${normalizedBase}${normalizedPath}`;

    const headers = new Headers({
      'Content-Type': 'application/json',
      ...config.defaultHeaders,
      ...(init.headers ?? {}),
    });

    const token = await config.getAuthToken?.();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    let requestInit: RequestInit = { ...init, headers };
    for (const interceptor of interceptors) {
      [url, requestInit] = await interceptor(url, requestInit);
    }

    const response = await fetch(url, requestInit);
    const contentType = response.headers.get('content-type') ?? '';
    const payload = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const message =
        typeof payload === 'object' && payload && 'message' in payload
          ? String((payload as { message: unknown }).message)
          : `Request failed with status ${response.status}`;
      throw new ApiError(message, response.status, payload);
    }

    return payload as T;
  }

  return {
    useRequestInterceptor(interceptor: RequestInterceptor) {
      interceptors.push(interceptor);
    },
    get: <T>(path: string, init?: RequestInit) => request<T>(path, { ...init, method: 'GET' }),
    post: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>(path, {
        ...init,
        method: 'POST',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    put: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>(path, {
        ...init,
        method: 'PUT',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    patch: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>(path, {
        ...init,
        method: 'PATCH',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    delete: <T>(path: string, init?: RequestInit) =>
      request<T>(path, { ...init, method: 'DELETE' }),
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;
