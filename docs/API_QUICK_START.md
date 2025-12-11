# Quick Start Examples

## 1. Generate API (Split by Controller - Recommended)

```bash
npm run gen:api -- --url=https://petstore3.swagger.io/api/v3/openapi.json
```

**Kết quả:**
```
src/generated/
  ├── api.ts                 # Types
  ├── query-keys.ts          # Query keys
  ├── index.ts               # Exports
  └── hooks/
      ├── pet.ts             # 🐶 Pet hooks
      ├── store.ts           # 🏪 Store hooks
      └── user.ts            # 👤 User hooks
```

## 2. Sử dụng trong Component

```tsx
// app/pets/page.tsx
'use client';

import { useGetPets, useCreatePet } from '@/generated/hooks/pet';
import { apiKeys } from '@/generated/query-keys';

export default function PetsPage() {
  // List pets
  const { data: pets, isLoading } = useGetPets();
  
  // Create pet mutation
  const createPet = useCreatePet({
    onSuccess: () => {
      alert('Pet created!');
    },
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1>My Pets</h1>
      
      <button onClick={() => {
        createPet.mutate({
          name: 'Fluffy',
          status: 'available',
        });
      }}>
        Add Pet
      </button>

      <ul>
        {pets?.map(pet => (
          <li key={pet.id}>{pet.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

## 3. Sử dụng với Path Parameters

```tsx
// app/pets/[id]/page.tsx
'use client';

import { useGetPetById, useUpdatePet, useDeletePet } from '@/generated/hooks/pet';

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const { data: pet, isLoading } = useGetPetById({ id: params.id });
  const updatePet = useUpdatePet();
  const deletePet = useDeletePet();

  if (isLoading) return <div>Loading...</div>;
  if (!pet) return <div>Pet not found</div>;

  return (
    <div>
      <h1>{pet.name}</h1>
      <p>Status: {pet.status}</p>
      
      <button onClick={() => {
        updatePet.mutate({
          id: params.id,
          body: { ...pet, status: 'sold' }
        });
      }}>
        Mark as Sold
      </button>
      
      <button onClick={() => {
        deletePet.mutate({ id: params.id });
      }}>
        Delete
      </button>
    </div>
  );
}
```

## 4. Ví dụ Real-World: E-commerce

### Generate API

```bash
npm run gen:api -- --url=https://api.myshop.com/swagger.json --name=shop
```

### Product List với Filter

```tsx
'use client';

import { useGetProducts } from '@/generated/hooks/product';
import { useState } from 'react';

export default function ProductsPage() {
  const [category, setCategory] = useState('all');
  
  const { data: products, isLoading } = useGetProducts({
    category: category === 'all' ? undefined : category,
  });

  return (
    <div>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
      </select>

      {isLoading ? (
        <div>Loading products...</div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {products?.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
```

### Shopping Cart

```tsx
'use client';

import { useGetCart, useAddToCart, useRemoveFromCart } from '@/generated/hooks/cart';
import { useGetProducts } from '@/generated/hooks/product';

export default function ShoppingPage() {
  const { data: products } = useGetProducts();
  const { data: cart } = useGetCart();
  const addToCart = useAddToCart();
  const removeFromCart = useRemoveFromCart();

  return (
    <div className="flex gap-4">
      {/* Products */}
      <div className="flex-1">
        <h2>Products</h2>
        {products?.map(product => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => {
              addToCart.mutate({
                productId: product.id,
                quantity: 1,
              });
            }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div className="w-80">
        <h2>Cart ({cart?.items.length || 0})</h2>
        {cart?.items.map(item => (
          <div key={item.id}>
            <p>{item.product.name} x {item.quantity}</p>
            <button onClick={() => {
              removeFromCart.mutate({ itemId: item.id });
            }}>
              Remove
            </button>
          </div>
        ))}
        <p>Total: ${cart?.total}</p>
      </div>
    </div>
  );
}
```

## 5. Server Component (No React Query)

```tsx
// app/products/page.tsx
import { apiClient } from '@/lib/api-client';

export default async function ProductsPage() {
  // Direct API call (no hooks, no React Query)
  const { data: products, error } = await apiClient.GET('/products');

  if (error) {
    return <div>Error loading products</div>;
  }

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products?.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

## 6. Multiple Controllers

```tsx
'use client';

import { useGetProfile, useUpdateProfile } from '@/generated/hooks/user';
import { useGetOrders } from '@/generated/hooks/order';
import { useGetCart } from '@/generated/hooks/cart';

export default function DashboardPage() {
  const { data: profile } = useGetProfile();
  const { data: orders } = useGetOrders();
  const { data: cart } = useGetCart();

  return (
    <div className="grid grid-cols-3 gap-4">
      <div>
        <h2>Profile</h2>
        <p>{profile?.name}</p>
        <p>{profile?.email}</p>
      </div>
      
      <div>
        <h2>Orders</h2>
        <p>Total: {orders?.length || 0}</p>
      </div>
      
      <div>
        <h2>Cart</h2>
        <p>Items: {cart?.items.length || 0}</p>
      </div>
    </div>
  );
}
```

## 7. Optimistic Updates

```tsx
'use client';

import { useUpdateProduct, apiKeys } from '@/generated/hooks/product';
import { useQueryClient } from '@tanstack/react-query';

export function ProductCard({ product }: { product: Product }) {
  const queryClient = useQueryClient();
  const updateProduct = useUpdateProduct({
    // Optimistic update
    onMutate: async (variables) => {
      // Cancel queries
      await queryClient.cancelQueries({ 
        queryKey: apiKeys.products.detail(variables.id) 
      });

      // Snapshot
      const previous = queryClient.getQueryData(
        apiKeys.products.detail(variables.id)
      );

      // Optimistically update
      queryClient.setQueryData(
        apiKeys.products.detail(variables.id),
        variables.body
      );

      return { previous };
    },
    // Rollback on error
    onError: (err, variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          apiKeys.products.detail(variables.id),
          context.previous
        );
      }
    },
    // Refetch after
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: apiKeys.products.detail(variables.id) 
      });
    },
  });

  return (
    <div>
      <h3>{product.name}</h3>
      <button onClick={() => {
        updateProduct.mutate({
          id: product.id,
          body: { ...product, stock: product.stock - 1 }
        });
      }}>
        Buy Now
      </button>
    </div>
  );
}
```

## 8. Infinite Scroll

```tsx
'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { apiKeys } from '@/generated/query-keys';

export default function InfiniteProductsPage() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: apiKeys.products.lists(),
    queryFn: async ({ pageParam = 1 }) => {
      const { data } = await apiClient.GET('/products', {
        params: { query: { page: pageParam, limit: 20 } }
      });
      return data;
    },
    getNextPageParam: (lastPage, pages) => {
      return lastPage?.hasMore ? pages.length + 1 : undefined;
    },
  });

  return (
    <div>
      {data?.pages.map((page, i) => (
        <div key={i}>
          {page?.items.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ))}
      
      {hasNextPage && (
        <button onClick={() => fetchNextPage()}>
          Load More
        </button>
      )}
    </div>
  );
}
```

## 9. Form với Validation

```tsx
'use client';

import { useCreateProduct } from '@/generated/hooks/product';
import { useState } from 'react';

export default function CreateProductPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  
  const createProduct = useCreateProduct({
    onSuccess: (data) => {
      alert(`Product created: ${data.name}`);
      setName('');
      setPrice('');
    },
    onError: (error) => {
      alert(`Error: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    createProduct.mutate({
      name,
      price: parseFloat(price),
      status: 'available',
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Product name"
        required
      />
      
      <input
        value={price}
        onChange={e => setPrice(e.target.value)}
        placeholder="Price"
        type="number"
        step="0.01"
        required
      />
      
      <button 
        type="submit" 
        disabled={createProduct.isPending}
      >
        {createProduct.isPending ? 'Creating...' : 'Create Product'}
      </button>
    </form>
  );
}
```

## 10. Setup React Query Provider

```tsx
// app/providers.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        retry: 1,
      },
    },
  }));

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

## Commands Cheatsheet

```bash
# Basic
npm run gen:api -- --url=<swagger-url>

# Custom output
npm run gen:api -- --url=<url> --output=./src/api

# Custom name
npm run gen:api -- --url=<url> --name=myapi

# Single file (no split)
npm run gen:api -- --url=<url> --no-split

# No React Query hooks
npm run gen:api -- --url=<url> --no-react-query

# Multiple APIs
npm run gen:api -- --url=<url1> --name=api1
npm run gen:api -- --url=<url2> --name=api2 --output=./src/api2
```

## Tips

1. **Re-run khi API changes** để sync types và hooks
2. **Commit generated files** để track API changes trong git
3. **Use query keys** từ `apiKeys` cho cache management
4. **Custom error handling** trong `src/lib/api-client.ts`
5. **DevTools** để debug React Query cache
