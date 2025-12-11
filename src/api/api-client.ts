/**
 * API Client
 * Configured openapi-fetch client with middleware
 */

import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from './api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

const authMiddleware: Middleware = {
  async onRequest({ request }) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }
    return request;
  },
};

const errorMiddleware: Middleware = {
  async onResponse({ response }) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      console.error('API Error:', error);
    }
    return response;
  },
};

export const apiClient = createClient<paths>({
  baseUrl: API_BASE_URL,
});

apiClient.use(authMiddleware);
apiClient.use(errorMiddleware);

export default apiClient;
