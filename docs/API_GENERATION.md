# API Code Generation

Generate TypeScript types and React Query hooks from OpenAPI/Swagger specifications.

## Setup

Install dependencies:

```bash
npm install
```

## Usage

### Basic Usage

Generate API from a Swagger/OpenAPI URL:

```bash
npm run gen:api -- --url=https://petstore.swagger.io/v2/swagger.json
```

### Advanced Options

```bash
# Custom output directory
npm run gen:api -- --url=https://api.example.com/swagger.json --output=./src/api

# Custom API name
npm run gen:api -- --url=https://api.example.com/swagger.json --name=petstore

# Skip React Query hooks generation
npm run gen:api -- --url=https://api.example.com/swagger.json --no-react-query

# Combine options
npm run gen:api -- --url=https://api.example.com/swagger.json --output=./src/api --name=myapi
```

## Generated Files

After running the script, you'll get:

```
src/
  generated/
    api.ts              # TypeScript types from OpenAPI spec
    api-hooks.ts        # React Query hooks
    index.ts            # Barrel export
  lib/
    api-client.ts       # API client configuration
```

## Usage Examples

### 1. Direct API Client Usage

```typescript
import { apiClient } from '@/lib/api-client';

// GET request
const { data, error } = await apiClient.GET('/users');

// POST request
const { data, error } = await apiClient.POST('/users', {
  body: {
    name: 'John Doe',
    email: 'john@example.com',
  },
});

// PUT request
const { data, error } = await apiClient.PUT('/users/{id}', {
  params: { path: { id: '123' } },
  body: { name: 'Jane Doe' },
});

// DELETE request
const { data, error } = await apiClient.DELETE('/users/{id}', {
  params: { path: { id: '123' } },
});
```

### 2. React Query Hooks

First, set up React Query in your app:

```typescript
// app/providers.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

```typescript
// app/layout.tsx
import { Providers } from './providers';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

Then create and use custom hooks:

```typescript
// src/generated/api-hooks.ts (add your custom hooks)
import { createGetHook, createPostHook, apiKeys } from './api-hooks';

// GET /users
export const useGetUsers = createGetHook('/users' as any, apiKeys.lists());

// GET /users/{id}
export const useGetUser = (id: string) => 
  createGetHook(`/users/${id}` as any, apiKeys.detail(id))();

// POST /users
export const useCreateUser = createPostHook('/users' as any, [apiKeys.lists()]);

// PUT /users/{id}
export const useUpdateUser = createPutHook('/users/{id}' as any, [
  apiKeys.lists(), 
  apiKeys.details()
]);

// DELETE /users/{id}
export const useDeleteUser = createDeleteHook('/users/{id}' as any, [
  apiKeys.lists()
]);
```

Use in components:

```typescript
// app/users/page.tsx
'use client';

import { useGetUsers, useCreateUser } from '@/generated/api-hooks';

export default function UsersPage() {
  const { data: users, isLoading, error } = useGetUsers();
  const createUser = useCreateUser({
    onSuccess: () => {
      alert('User created!');
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Users</h1>
      <button
        onClick={() => {
          createUser.mutate({
            name: 'New User',
            email: 'user@example.com',
          });
        }}
      >
        Create User
      </button>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### 3. Type-Safe API Calls

```typescript
import type { paths, components } from '@/generated/api';

// Use component schemas
type User = components['schemas']['User'];

// Use path operation types
type GetUsersResponse = paths['/users']['get']['responses']['200']['content']['application/json'];
type CreateUserRequest = paths['/users']['post']['requestBody']['content']['application/json'];

const user: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
};
```

## Configuration

### Environment Variables

Set your API base URL in `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

### Custom API Client

Modify `src/lib/api-client.ts` to customize:

- Authentication (token handling)
- Error handling
- Request/response interceptors
- Base URL configuration

```typescript
// src/lib/api-client.ts
import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from '@/generated/api';

const authMiddleware: Middleware = {
  async onRequest({ request }) {
    // Add your auth logic here
    const token = getAuthToken();
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }
    return request;
  },
};

export const apiClient = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
});

apiClient.use(authMiddleware);
```

## Tips

1. **Run on API updates**: Re-run the generator whenever your API specification changes
2. **Version control**: Commit generated files to see API changes in diffs
3. **Custom hooks**: Add your custom React Query hooks in the generated hooks file
4. **Type safety**: Let TypeScript guide you - the types are fully generated from your spec
5. **Error handling**: Customize error handling in the API client middleware

## Troubleshooting

### CORS Issues

If you encounter CORS errors when fetching the OpenAPI spec:

1. Download the spec file manually
2. Use the local file path:

```bash
npm run gen:api -- --url=./openapi.json
```

### Type Errors

If you see type errors after generation:

1. Ensure your OpenAPI spec is valid
2. Check that all required dependencies are installed
3. Restart your TypeScript server in VS Code

## Resources

- [openapi-typescript Documentation](https://openapi-ts.pages.dev/)
- [openapi-fetch Documentation](https://openapi-ts.pages.dev/openapi-fetch/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [OpenAPI Specification](https://swagger.io/specification/)
