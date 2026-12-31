# SHUBAMASTHU_FRONTEND

Monorepo for the **SHUBAMASTHU** e-commerce platform, containing the customer storefront, admin dashboard, Expo mobile app, and shared packages.

## Repository Structure

```text
SHUBAMASTHU_FRONTEND/
├── apps/
│   ├── web/        # React + Vite customer storefront and admin dashboard
│   └── mobile/     # React Native + Expo Router mobile app
├── packages/
│   ├── api-client/      # Shared HTTP client, endpoints, and interceptors
│   ├── types/           # Shared TypeScript domain types
│   ├── validation/      # Shared Zod validation schemas
│   ├── business-logic/  # Shared pricing, cart, discount, and order rules
│   ├── design-tokens/   # Shared colors, typography, spacing, and breakpoints
│   ├── config/          # Shared ESLint and TypeScript presets
│   └── utils/           # Shared currency, date, and formatting utilities
├── docs/           # Architecture and workflow documentation
├── scripts/        # Setup and workspace verification scripts
└── tests/          # E2E, integration, and test data directories
```

## Quick Start

```bash
# 1. Check Node/npm versions and copy .env.example files
npm run setup

# 2. Install workspace dependencies
npm install

# 3. Verify workspace structure
npm run check:workspace

# 4. Run apps
npm run dev:web
npm run dev:mobile
```

## Useful Commands

| Command | Description |
| --- | --- |
| `npm run setup` | Initializes local `.env` files from `.env.example` |
| `npm run check:workspace` | Validates expected apps, packages, and entry files |
| `npm run dev:web` | Starts the React + Vite dev server |
| `npm run build:web` | Builds the web app for production |
| `npm run dev:mobile` | Starts the Expo development server |
| `npm run lint` | Runs ESLint across JavaScript/JSX files |
| `npm run format` | Formats files with Prettier |

See [`docs/frontend-architecture.md`](docs/frontend-architecture.md) for more details.
# SHUBAMASTHU_FRONTEND
# SHUBAMASTHU_FRONTEND
