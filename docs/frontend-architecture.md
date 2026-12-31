# Frontend Architecture

`SHUBAMASTHU_FRONTEND` is organized as an npm workspaces monorepo:

- **`apps/web`**: React + Vite web application housing both the customer storefront and admin dashboard.
- **`apps/mobile`**: React Native + Expo Router mobile app for iOS, Android, and mobile web.
- **`packages/*`**: Platform-agnostic shared modules (types, API client, Zod validation, business logic, design tokens, config, and utilities).

## Design Principles

1. Keep domain logic, pricing, validation, and API contracts inside `packages/*`.
2. Organize UI code by route/page in `pages/` and reusable domain modules in `features/`.
3. Keep `apps/web` customer and admin surfaces separated at the layout and routing layers.
