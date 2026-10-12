export const PRIMARY_API_URL = (import.meta.env.VITE_PRIMARY_API_URL || import.meta.env.PRIMARY_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
export const SECONDARY_API_URL = (import.meta.env.VITE_SECONDARY_API_URL || import.meta.env.SECONDARY_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export const API_BASE_URL = PRIMARY_API_URL;

// PAU = https://backend-application-q9i2.onrender.com
// SAU = https://backend-application-beta.vercel.app

// Silent background pre-warm to wake up serverless backend instance immediately on site load
if (typeof window !== 'undefined') {
  setTimeout(() => {
    fetch(`${PRIMARY_API_URL}/api/categories/`, { method: 'HEAD', credentials: 'include' }).catch(() => {});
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
    '/consultation'
  ];
  return secondaryKeywords.some(keyword => endpoint.includes(keyword));
}

interface CacheEntry {
  data: any;
  timestamp: number;
}

const apiCache = new Map<string, CacheEntry>();
const pendingRequests = new Map<string, Promise<any>>();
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
    // Clear GET cache when mutations occur
    apiCache.clear();
  }

  const token = getAccessToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  } as Record<string, string>;

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Route to secondary backend for OTP / updates / consultation; primary for everything else
  const baseUrl = isSecondaryEndpoint(endpoint) ? SECONDARY_API_URL : PRIMARY_API_URL;
  const url = `${baseUrl}${endpoint}`;

  const requestPromise = (async () => {
    try {
      const response = await fetch(url, {
        credentials: 'include', // Sends HttpOnly cookies when available
        ...options,
        headers,
      });

      if (!response.ok) {
        let errorMsg = `API error: ${response.status}`;

        try {
          const errData = await response.json();
          if (errData.error) {
            errorMsg = typeof errData.error === 'string' ? errData.error : (Array.isArray(errData.error) ? errData.error[0] : JSON.stringify(errData.error));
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
        } catch (e) {}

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

      const data = await response.json();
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