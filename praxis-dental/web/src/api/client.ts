// Small fetch-based API client.
// - Points at import.meta.env.VITE_API_BASE
// - Attaches the JWT bearer token from localStorage
// - Throws ApiError on non-2xx so callers can fall back to mock data.

const TOKEN_KEY = 'praxis.token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000';

interface RequestOptions {
  method?: string;
  body?: unknown;
  /** When true, do not attach the Authorization header (e.g. login). */
  anonymous?: boolean;
  signal?: AbortSignal;
}

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (!opts.anonymous) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const url = `${BASE}/api/v1${path}`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: opts.method ?? 'GET',
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: opts.signal,
    });
  } catch (err) {
    // Network failure (offline / load shedding) — surface as a 0-status ApiError.
    throw new ApiError(0, err instanceof Error ? err.message : 'Network error');
  }

  if (res.status === 401) {
    clearToken();
    throw new ApiError(401, 'Unauthorized');
  }

  if (!res.ok) {
    let message = res.statusText;
    try {
      const data = (await res.json()) as { message?: string };
      if (data?.message) message = data.message;
    } catch {
      // ignore body parse errors
    }
    throw new ApiError(res.status, message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  get: <T>(path: string, signal?: AbortSignal) => request<T>(path, { signal }),
  post: <T>(path: string, body: unknown, opts?: { anonymous?: boolean }) =>
    request<T>(path, { method: 'POST', body, anonymous: opts?.anonymous }),
  put: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'PUT', body }),
  del: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
