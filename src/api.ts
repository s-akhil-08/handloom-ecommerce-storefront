export const PRIMARY_API_URL = (import.meta.env.PRIMARY_API_URL || '').replace(/\/$/, '');
export const SECONDARY_API_URL = (import.meta.env.SECONDARY_API_URL || '').replace(/\/$/, '');

export const API_BASE_URL = PRIMARY_API_URL || SECONDARY_API_URL;

const PRIMARY_TIMEOUT_MS = 12000;
const PRIMARY_COOLDOWN_MS = 60 * 1000;
let primaryDownUntil = 0;

// Silent background pre-warm to wake up backend instance immediately on site load
if (typeof window !== 'undefined' && PRIMARY_API_URL) {
  setTimeout(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PRIMARY_TIMEOUT_MS);
    fetch(`${PRIMARY_API_URL}/api/categories/`, {
      method: 'HEAD',
      credentials: 'include',
      signal: controller.signal,
    })
      .then((res) => {
        if (res.status >= 500 || res.status === 429) {
          primaryDownUntil = Date.now() + PRIMARY_COOLDOWN_MS;
        }
      })
      .catch(() => {
        primaryDownUntil = Date.now() + PRIMARY_COOLDOWN_MS;
      })
      .finally(() => {
        clearTimeout(timer);
      });
  }, 0);
}

// Token Storage - Persists authentication session across page reloads
export function setAuthTokens(access?: string | null, refresh?: string | null) {
  if (typeof window !== 'undefined') {
    if (access) localStorage.setItem('access', access);
    else localStorage.removeItem('access');
    if (refresh) localStorage.setItem('refresh', refresh);
    else localStorage.removeItem('refresh');
  }
}

export function getAccessToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access');
  }
  return null;
}

export function getRefreshToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('refresh');
  }
  return null;
}

export function clearAuthTokens() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
  }
}

function isSecondaryEndpoint(endpoint: string): boolean {
  const secondaryKeywords = [
    '/verify-otp',
    '/resend-otp',
    '/forgot-password',
    '/verify-forgot-otp',
    '/reset-password',
    '/change-mobile',
    '/change-email',
    '/confirm-change',
    '/register',
    '/consultation',
  ];
  return secondaryKeywords.some((keyword) => endpoint.includes(keyword));
}

function isTransientPrimaryFailure(status: number, contentType: string): boolean {
  if (status >= 500 || status === 429) return true;
  // Render cold-start / maintenance pages return HTML instead of JSON
  if (!contentType.includes('application/json')) return true;
  return false;
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  headers: Record<string, string>,
  timeoutMs?: number
): Promise<Response> {
  if (!timeoutMs || timeoutMs <= 0) {
    return fetch(url, {
      credentials: 'include',
      ...options,
      headers,
    });
  }

  const controller = new AbortController();
  const externalSignal = options.signal;
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    return await fetch(url, {
      credentials: 'include',
      ...options,
      headers,
      signal: controller.signal,
    });
  } catch (err) {
    if (timedOut) {
      throw new Error('PRIMARY_TIMEOUT');
    }
    throw err;
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

async function parseApiResponse(response: Response) {
  if (!response.ok) {
    let errorMsg = `API error: ${response.status}`;

    try {
      const errData = await response.json();
      if (errData.error) {
        errorMsg =
          typeof errData.error === 'string'
            ? errData.error
            : Array.isArray(errData.error)
              ? errData.error[0]
              : JSON.stringify(errData.error);
      } else if (errData.detail) {
        errorMsg = errData.detail;
      } else if (typeof errData === 'object' && Object.keys(errData).length > 0) {
        const val = Object.values(errData)[0];
        if (Array.isArray(val)) {
          errorMsg = val[0];
        } else if (typeof val === 'string') {
          errorMsg = val;
        } else {
          errorMsg = JSON.stringify(val);
        }
      }
    } catch {
      // Ignore invalid JSON error bodies
    }

    if (response.status === 401) {
      clearAuthTokens();
    }

    throw new Error(errorMsg);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    await response.text();
    throw new Error('Server returned an unexpected response format.');
  }

  return response.json();
}

interface CacheEntry {
  data: unknown;
  timestamp: number;
}

const apiCache = new Map<string, CacheEntry>();
const pendingRequests = new Map<string, Promise<unknown>>();
const CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes

export function clearApiCache() {
  apiCache.clear();
  pendingRequests.clear();
}

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const isCacheable = method === 'GET';
  const cacheKey = `${endpoint}`;

  if (isCacheable) {
    const cached = apiCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.data;
    }

    if (pendingRequests.has(cacheKey)) {
      return pendingRequests.get(cacheKey);
    }
  } else {
    apiCache.clear();
  }

  const token = getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const preferSecondary = isSecondaryEndpoint(endpoint);
  const canFallbackToSecondary =
    Boolean(SECONDARY_API_URL) && SECONDARY_API_URL !== PRIMARY_API_URL;
  const primaryInCooldown = canFallbackToSecondary && Date.now() < primaryDownUntil;
  const useSecondaryFirst =
    (preferSecondary && Boolean(SECONDARY_API_URL)) ||
    (primaryInCooldown && canFallbackToSecondary) ||
    (!PRIMARY_API_URL && Boolean(SECONDARY_API_URL));

  const requestPromise = (async () => {
    try {
      let response: Response;

      if (useSecondaryFirst) {
        response = await fetchWithTimeout(`${SECONDARY_API_URL}${endpoint}`, options, headers);
      } else {
        try {
          response = await fetchWithTimeout(
            `${PRIMARY_API_URL}${endpoint}`,
            options,
            headers,
            canFallbackToSecondary ? PRIMARY_TIMEOUT_MS : undefined
          );
          const contentType = response.headers.get('content-type') || '';
          if (canFallbackToSecondary && isTransientPrimaryFailure(response.status, contentType)) {
            primaryDownUntil = Date.now() + PRIMARY_COOLDOWN_MS;
            response = await fetchWithTimeout(`${SECONDARY_API_URL}${endpoint}`, options, headers);
          }
        } catch (err) {
          if (options.signal?.aborted || !canFallbackToSecondary) {
            throw err;
          }
          // Primary failed (network/CORS/timeout/cold start) -> silently fall back to secondary
          primaryDownUntil = Date.now() + PRIMARY_COOLDOWN_MS;
          response = await fetchWithTimeout(`${SECONDARY_API_URL}${endpoint}`, options, headers);
        }
      }

      const data = await parseApiResponse(response);
      if (isCacheable) {
        apiCache.set(cacheKey, { data, timestamp: Date.now() });
      }
      return data;
    } finally {
      if (isCacheable) {
        pendingRequests.delete(cacheKey);
      }
    }
  })();

  if (isCacheable) {
    pendingRequests.set(cacheKey, requestPromise);
  }

  return requestPromise;
}
