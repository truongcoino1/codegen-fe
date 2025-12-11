# API Generation Examples

## Quick Start

### 1. Generate API from Petstore Swagger

```bash
npm run gen:api -- --url=https://petstore3.swagger.io/api/v3/openapi.json
```

This will generate:
- `src/generated/api.ts` - TypeScript types
- `src/generated/api-hooks.ts` - React Query hooks (auto-generated for all endpoints)
- `src/lib/api-client.ts` - API client configuration

### 2. Setup React Query Provider

```tsx
// app/providers.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

```tsx
// app/layout.tsx
import { Providers } from './providers';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### 3. Use Auto-Generated Hooks

After running the generator, you'll have hooks automatically created for all your API endpoints!

```tsx
// app/pets/page.tsx
'use client';

import { 
  useGetPets,
  useGetPetById,
  useCreatePet,
  useUpdatePet,
  useDeletePet
} from '@/generated/api-hooks';

export default function PetsPage() {
  // GET /pets - List all pets
  const { data: pets, isLoading, error } = useGetPets();

  // POST /pets - Create a new pet
  const createPet = useCreatePet({
    onSuccess: () => {
      alert('Pet created successfully!');
    },
  });

  // PUT /pets/{id} - Update a pet
  const updatePet = useUpdatePet({
    onSuccess: () => {
      alert('Pet updated!');
    },
  });

  // DELETE /pets/{id} - Delete a pet
  const deletePet = useDeletePet({
    onSuccess: () => {
      alert('Pet deleted!');
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Pets</h1>
      
      <button
        onClick={() => {
          createPet.mutate({
            name: 'Fluffy',
            status: 'available',
          });
        }}
      >
        Add Pet
      </button>

      <ul>
        {pets?.map((pet) => (
          <li key={pet.id}>
            {pet.name} - {pet.status}
            <button
              onClick={() => {
                updatePet.mutate({
                  id: pet.id,
                  body: { ...pet, status: 'sold' },
                });
              }}
            >
              Mark as Sold
            </button>
            <button
              onClick={() => {
                deletePet.mutate({ id: pet.id });
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### 4. Use Hook with Path Parameters

```tsx
// app/pets/[id]/page.tsx
'use client';

import { useGetPetById } from '@/generated/api-hooks';

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const { data: pet, isLoading } = useGetPetById({ id: params.id });

  if (isLoading) return <div>Loading...</div>;
  if (!pet) return <div>Pet not found</div>;

  return (
    <div>
      <h1>{pet.name}</h1>
      <p>Status: {pet.status}</p>
      <p>Category: {pet.category?.name}</p>
    </div>
  );
}
```

### 5. Advanced: Optimistic Updates

```tsx
'use client';

import { useUpdatePet, apiKeys } from '@/generated/api-hooks';
import { useQueryClient } from '@tanstack/react-query';

export default function PetOptimistic({ pet }: { pet: Pet }) {
  const queryClient = useQueryClient();

  const updatePet = useUpdatePet({
    // Optimistic update
    onMutate: async (variables) => {
      // Cancel outgoing queries
      await queryClient.cancelQueries({ 
        queryKey: apiKeys.pets.detail(variables.id) 
      });

      // Snapshot previous value
      const previousPet = queryClient.getQueryData(
        apiKeys.pets.detail(variables.id)
      );

      // Optimistically update
      queryClient.setQueryData(
        apiKeys.pets.detail(variables.id),
        variables.body
      );

      return { previousPet };
    },
    // Rollback on error
    onError: (err, variables, context) => {
      if (context?.previousPet) {
        queryClient.setQueryData(
          apiKeys.pets.detail(variables.id),
          context.previousPet
        );
      }
    },
    // Refetch after success or error
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: apiKeys.pets.detail(variables.id) 
      });
    },
  });

  return (
    <button
      onClick={() => {
        updatePet.mutate({
          id: pet.id,
          body: { ...pet, status: 'sold' },
        });
      }}
    >
      Mark as Sold
    </button>
  );
}
```

### 6. Direct API Client Usage (Without React Query)

```tsx
// Server Component or API Route
import { apiClient } from '@/lib/api-client';

export default async function ServerPetsPage() {
  const { data: pets, error } = await apiClient.GET('/pets');

  if (error) {
    return <div>Error loading pets</div>;
  }

  return (
    <ul>
      {pets?.map((pet) => (
        <li key={pet.id}>{pet.name}</li>
      ))}
    </ul>
  );
}
```

### 7. API Route Handler

```tsx
// app/api/pets/route.ts
import { apiClient } from '@/lib/api-client';
import { NextResponse } from 'next/server';

export async function GET() {
  const { data, error } = await apiClient.GET('/pets');

  if (error) {
    return NextResponse.json({ error }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  const { data, error } = await apiClient.POST('/pets', {
    body,
  });

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  return NextResponse.json(data);
}
```

## Real-World Examples

### Example 1: User Management

```bash
npm run gen:api -- --url=https://api.example.com/swagger.json --name=users
```

```tsx
import { useGetUsers, useCreateUser, useUpdateUser } from '@/generated/users-hooks';

function UsersManager() {
  const { data: users } = useGetUsers();
  const createUser = useCreateUser();

  return (
    <div>
      {users?.map(user => <UserCard key={user.id} user={user} />)}
      <CreateUserForm onSubmit={(data) => createUser.mutate(data)} />
    </div>
  );
}
```

### Example 2: E-commerce Product Catalog

```bash
npm run gen:api -- --url=https://api.shop.com/openapi.json --name=shop --output=./src/api
```

```tsx
import { useGetProducts, useGetProductById } from '@/api/shop-hooks';

function ProductList() {
  const { data: products, isLoading } = useGetProducts({ 
    category: 'electronics' 
  });

  return (
    <div>
      {isLoading ? <Spinner /> : <ProductGrid products={products} />}
    </div>
  );
}

function ProductDetail({ productId }: { productId: string }) {
  const { data: product } = useGetProductById({ id: productId });
  
  return <ProductInfo product={product} />;
}
```

### Example 3: Multiple APIs

```bash
# Generate multiple API clients
npm run gen:api -- --url=https://api.users.com/swagger.json --name=users
npm run gen:api -- --url=https://api.products.com/swagger.json --name=products
npm run gen:api -- --url=https://api.orders.com/swagger.json --name=orders
```

```tsx
import { useGetUsers } from '@/generated/users-hooks';
import { useGetProducts } from '@/generated/products-hooks';
import { useGetOrders } from '@/generated/orders-hooks';

function Dashboard() {
  const { data: users } = useGetUsers();
  const { data: products } = useGetProducts();
  const { data: orders } = useGetOrders();

  return (
    <div>
      <UsersWidget users={users} />
      <ProductsWidget products={products} />
      <OrdersWidget orders={orders} />
    </div>
  );
}
```

## Configuration

### Environment Variables

```env
# .env.local
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

### Custom API Client

Modify `src/lib/api-client.ts` to add custom middleware:

```typescript
import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from '@/generated/api';

// Logging middleware
const loggingMiddleware: Middleware = {
  async onRequest({ request }) {
    console.log('→', request.method, request.url);
    return request;
  },
  async onResponse({ response }) {
    console.log('←', response.status, response.url);
    return response;
  },
};

// Retry middleware
const retryMiddleware: Middleware = {
  async onResponse({ request, response }) {
    if (response.status === 429) {
      // Retry after rate limit
      await new Promise(resolve => setTimeout(resolve, 1000));
      return fetch(request);
    }
    return response;
  },
};

export const apiClient = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
});

apiClient.use(authMiddleware);
apiClient.use(loggingMiddleware);
apiClient.use(retryMiddleware);
```

## Tips & Best Practices

1. **Regenerate on API changes**: Run the generator whenever your OpenAPI spec changes
2. **Version control**: Commit generated files to track API changes
3. **Query keys**: Use the auto-generated query keys for cache invalidation
4. **Error handling**: Customize error handling in `api-client.ts`
5. **Loading states**: Always handle `isLoading` and `error` states
6. **Optimistic updates**: Use for better UX on mutations
7. **Server vs Client**: Use direct `apiClient` in Server Components, hooks in Client Components

## Troubleshooting

### Issue: Types are not updating

**Solution**: Delete the generated files and regenerate:
```bash
rm -rf src/generated
npm run gen:api -- --url=your-url
```

### Issue: Hooks not found

**Solution**: Check that you're importing from the correct path:
```tsx
import { useGetUsers } from '@/generated/api-hooks'; // ✅
import { useGetUsers } from '@/generated/api'; // ❌
```

### Issue: Authentication not working

**Solution**: Update the auth middleware in `src/lib/api-client.ts`:
```typescript
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    const token = getYourAuthToken(); // Your auth logic here
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }
    return request;
  },
};
```
