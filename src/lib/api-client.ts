import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from '@/generated/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

// Auth middleware
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    // Get token from localStorage, cookies, or your auth solution
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }
    
    return request;
  },
};

// Error handling middleware
const errorMiddleware: Middleware = {
  async onResponse({ response }) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      console.error('API Error:', error);
      // You can add custom error handling here (toast notifications, etc.)
    }
    return response;
  },
};

// Create the API client
export const apiClient = createClient<paths>({
  baseUrl: API_BASE_URL,
});

// Register middleware
apiClient.use(authMiddleware);
apiClient.use(errorMiddleware);

export default apiClient;
