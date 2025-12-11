# API Generation với Controller Split

Script mới cho phép tách hooks theo từng controller/tag để dễ quản lý hơn.

## Sử dụng

### Tách theo Controller (mặc định)

```bash
npm run gen:api -- --url=https://petstore3.swagger.io/api/v3/openapi.json
```

Kết quả:
```
src/generated/
  ├── api.ts                    # TypeScript types
  ├── query-keys.ts             # Query keys factory
  ├── index.ts                  # Barrel exports
  └── hooks/
      ├── pet.ts                # Pet controller hooks
      ├── store.ts              # Store controller hooks
      └── user.ts               # User controller hooks
```

### Tất cả trong 1 file

```bash
npm run gen:api -- --url=https://petstore3.swagger.io/api/v3/openapi.json --no-split
```

Kết quả:
```
src/generated/
  ├── api.ts                    # TypeScript types
  ├── query-keys.ts             # Query keys factory
  ├── api-hooks.ts              # Tất cả hooks trong 1 file
  └── index.ts                  # Barrel exports
```

## Ví dụ sử dụng

### Import từ controller riêng

```typescript
// ✅ Import từ controller Pet
import { useGetPets, useGetPetById, useCreatePet } from '@/generated/hooks/pet';

// ✅ Import từ controller User
import { useGetUsers, useCreateUser } from '@/generated/hooks/user';

// ✅ Import query keys
import { apiKeys } from '@/generated/query-keys';

function PetsPage() {
  const { data: pets } = useGetPets();
  const createPet = useCreatePet();
  
  return <div>...</div>;
}
```

### Import tất cả (với --no-split)

```typescript
import { 
  useGetPets, 
  useGetUsers, 
  useCreatePet 
} from '@/generated/api-hooks';
```

## Cấu trúc File theo Controller

Mỗi controller file chứa:
- Import statements
- Type definitions
- Tất cả hooks của controller đó

```typescript
// hooks/pet.ts
/**
 * Pet Controller Hooks
 * Auto-generated React Query hooks
 */

import { useQuery, useMutation, ... } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import { apiKeys } from '../query-keys';

export function useGetPets(params?: any, options?: ...) {
  // Implementation
}

export function useGetPetById({ id }: { id: string }, options?: ...) {
  // Implementation
}

export function useCreatePet(options?: ...) {
  // Implementation
}
```

## Options

```bash
# Custom output directory
npm run gen:api -- --url=<url> --output=./src/api

# Custom API name
npm run gen:api -- --url=<url> --name=myapi

# Không generate React Query hooks
npm run gen:api -- --url=<url> --no-react-query

# Tất cả trong 1 file (không tách)
npm run gen:api -- --url=<url> --no-split

# Kết hợp options
npm run gen:api -- --url=<url> --output=./src/api --name=shop --no-split
```

## Ưu điểm của việc tách theo Controller

### 1. **Tổ chức tốt hơn**
```
✅ hooks/pet.ts         - 10 hooks về Pet
✅ hooks/user.ts        - 15 hooks về User
✅ hooks/store.ts       - 8 hooks về Store

vs

❌ api-hooks.ts         - 33 hooks lộn xộn
```

### 2. **Import rõ ràng hơn**
```typescript
// ✅ Rõ ràng đang dùng Pet hooks
import { useGetPets, useCreatePet } from '@/generated/hooks/pet';

// ❌ Không biết hook này thuộc controller nào
import { useGetPets, useCreateUser } from '@/generated/api-hooks';
```

### 3. **Tree-shaking tốt hơn**
- Chỉ bundle code của controller được sử dụng
- File size nhỏ hơn trong production

### 4. **Dễ navigate**
- Tìm hooks nhanh hơn
- Code review dễ hơn
- Merge conflicts ít hơn

### 5. **Phù hợp với API lớn**
- API có 100+ endpoints → 5-10 controller files
- Dễ maintain và scale

## So sánh

### Split (Mặc định)
```typescript
// Clear separation
import { useGetPets, useCreatePet } from '@/generated/hooks/pet';
import { useGetOrders } from '@/generated/hooks/order';
import { useGetProfile } from '@/generated/hooks/user';

function Dashboard() {
  const { data: pets } = useGetPets();
  const { data: orders } = useGetOrders();
  const { data: profile } = useGetProfile();
  
  return <div>...</div>;
}
```

### No Split
```typescript
// Everything from one place
import { 
  useGetPets, 
  useCreatePet,
  useGetOrders,
  useGetProfile
} from '@/generated/api-hooks';

function Dashboard() {
  const { data: pets } = useGetPets();
  const { data: orders } = useGetOrders();
  const { data: profile } = useGetProfile();
  
  return <div>...</div>;
}
```

## Khi nào dùng từng cách?

### Dùng Split (mặc định)
- ✅ API lớn (>20 endpoints)
- ✅ Nhiều controllers/resources
- ✅ Team lớn, nhiều người cùng làm
- ✅ Cần tổ chức code rõ ràng

### Dùng No Split
- ✅ API nhỏ (<20 endpoints)
- ✅ Ít controllers
- ✅ Làm 1 mình hoặc team nhỏ
- ✅ Thích import đơn giản

## Tags trong OpenAPI

Script sử dụng `tags` từ OpenAPI spec để group:

```yaml
# OpenAPI Spec
paths:
  /pets:
    get:
      tags: [pet]          # → hooks/pet.ts
      summary: List pets
  /users:
    get:
      tags: [user]         # → hooks/user.ts
      summary: List users
```

Nếu không có tags, script sẽ dùng path segment đầu tiên:
```
/pets/{id}     → hooks/pets.ts
/users/profile → hooks/users.ts
```

## Regenerate

Khi API thay đổi, chỉ cần chạy lại:

```bash
npm run gen:api -- --url=<your-url>
```

Script sẽ:
1. ✅ Xóa và tạo lại tất cả files
2. ✅ Giữ nguyên structure
3. ✅ Update types và hooks
4. ✅ Không ảnh hưởng code của bạn

## Tips

1. **Commit generated files** để track API changes
2. **Thêm vào .gitignore** nếu muốn generate mỗi lần
3. **Run trước khi commit** để đảm bảo sync với API
4. **Review diffs** để thấy API changes
