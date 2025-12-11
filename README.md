# Next 16 Generators Starter

Project Next.js (16+) demo với nhiều loại codegen phục vụ Senior FE:

- ✅ Gen module + route (Next App Router) + hook + api + types
- ✅ Gen routes + menu từ config
- ✅ Gen i18n keys sync giữa các locale
- ✅ Gen icon React component từ SVG
- ✅ Gen barrel `index.ts` tự động
- ✅ Gen API client + React Query hooks từ OpenAPI (via orval)
- ✅ CI template (GitHub Actions)

## Scripts chính

- `npm run dev` – chạy Next dev
- `npm run gen:module user` – tạo module `user` + route `/user`
- `npm run gen:routes-menu` – generate `src/generated/routes.tsx` + `menu.tsx`
- `npm run gen:i18n` – sync keys giữa `locales/en/common.json` và `locales/vi/common.json`
- `npm run gen:icons` – scan `public/icons/*.svg` → `src/generated/icons.tsx`
- `npm run gen:barrels` – tạo `index.ts` cho mọi thư mục trong `src`
- `npm run gen:api` – dùng orval đọc `openapi.json` → gen `src/generated/api.ts` + hooks

Bạn có thể thêm file `openapi.json` ở root để chạy `npm run gen:api`.

Các script viết bằng TypeScript, chạy bằng `tsx`.
