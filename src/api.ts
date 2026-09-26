export const PRIMARY_API_URL = (import.meta.env.VITE_PRIMARY_API_URL || import.meta.env.PRIMARY_API_URL || import.meta.env.VITE_API_BASE_URL || 'https://backend-application-q9i2.onrender.com').replace(/\/$/, '');
export const SECONDARY_API_URL = (import.meta.env.VITE_SECONDARY_API_URL || import.meta.env.SECONDARY_API_URL || 'https://backend-application-beta.vercel.app').replace(/\/$/, '');

export const API_BASE_URL = PRIMARY_API_URL;

// Silent background pre-warm to wake up serverless backend instance immediately on site load
if (typeof window !== 'undefined') {
  setTimeout(() => {
    fetch(`${PRIMARY_API_URL}/api/categories/`, { method: 'HEAD' }).catch(() => {});
  }, 0);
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

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('access'); // as per tokens: { access: ... }
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  } as Record<string, string>;

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // OTP and Consultation endpoints use SECONDARY_API_URL; all remaining use PRIMARY_API_URL
  const baseUrl = isSecondaryEndpoint(endpoint) ? SECONDARY_API_URL : PRIMARY_API_URL;

  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMsg = `API error: ${response.status}`;
    let isTokenError = false;

    try {
      const errData = await response.json();
      
      if (errData.code === 'token_not_valid') {
        isTokenError = true;
      }
      
      if (errData.error) {
        errorMsg = typeof errData.error === 'string' ? errData.error : (Array.isArray(errData.error) ? errData.error[0] : JSON.stringify(errData.error));
      } else if (errData.detail) {
        errorMsg = errData.detail;
        if (typeof errData.detail === 'string' && errData.detail.includes('token not valid')) {
          isTokenError = true;
        }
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

    // Handle expired token globally
    if (response.status === 401 && isTokenError) {
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      // Force reload to clear React state and fetch public data cleanly
      window.location.reload();
      // Halt execution while reloading
      await new Promise(() => {});
    }

    throw new Error(errorMsg);
  }

  return response.json();
}


// Local Test code

// export const PRIMARY_API_URL = (import.meta.env.VITE_PRIMARY_API_URL || import.meta.env.PRIMARY_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
// export const SECONDARY_API_URL = (import.meta.env.VITE_SECONDARY_API_URL || import.meta.env.SECONDARY_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

// export const API_BASE_URL = PRIMARY_API_URL;

// // Silent background pre-warm to wake up serverless backend instance immediately on site load
// if (typeof window !== 'undefined') {
//   setTimeout(() => {
//     fetch(`${PRIMARY_API_URL}/api/categories/`, { method: 'HEAD' }).catch(() => {});
//   }, 0);
// }


// function isSecondaryEndpoint(endpoint: string): boolean {
//   const secondaryKeywords = [
//     '/verify-otp',
//     '/resend-otp',
//     '/forgot-password',
//     '/verify-forgot-otp',
//     '/reset-password',
//     '/change-mobile',
//     '/change-email',
//     '/confirm-change',
//     '/register',
//     '/consultation'
//   ];
//   return secondaryKeywords.some(keyword => endpoint.includes(keyword));
// }

// export async function fetchApi(endpoint: string, options: RequestInit = {}) {
//   const token = localStorage.getItem('access'); // as per tokens: { access: ... }
//   const headers = {
//     'Content-Type': 'application/json',
//     ...options.headers,
//   } as Record<string, string>;

//   if (token) {
//     headers['Authorization'] = `Bearer ${token}`;
//   }

//   // OTP and Consultation endpoints use SECONDARY_API_URL; all remaining use PRIMARY_API_URL
//   const baseUrl = isSecondaryEndpoint(endpoint) ? SECONDARY_API_URL : PRIMARY_API_URL;

//   const response = await fetch(`${baseUrl}${endpoint}`, {
//     ...options,
//     headers,
//   });

//   if (!response.ok) {
//     let errorMsg = `API error: ${response.status}`;
//     let isTokenError = false;

//     try {
//       const errData = await response.json();
      
//       if (errData.code === 'token_not_valid') {
//         isTokenError = true;
//       }
      
//       if (errData.error) {
//         errorMsg = typeof errData.error === 'string' ? errData.error : (Array.isArray(errData.error) ? errData.error[0] : JSON.stringify(errData.error));
//       } else if (errData.detail) {
//         errorMsg = errData.detail;
//         if (typeof errData.detail === 'string' && errData.detail.includes('token not valid')) {
//           isTokenError = true;
//         }
//       } else if (typeof errData === 'object' && Object.keys(errData).length > 0) {
//         const val = Object.values(errData)[0];
//         if (Array.isArray(val)) {
//           errorMsg = val[0];
//         } else if (typeof val === 'string') {
//           errorMsg = val;
//         } else {
//           errorMsg = JSON.stringify(val);
//         }
//       }
//     } catch (e) {}

//     // Handle expired token globally
//     if (response.status === 401 && isTokenError) {
//       localStorage.removeItem('access');
//       localStorage.removeItem('refresh');
//       // Force reload to clear React state and fetch public data cleanly
//       window.location.reload();
//       // Halt execution while reloading
//       await new Promise(() => {});
//     }

//     throw new Error(errorMsg);
//   }

//   return response.json();
// }
