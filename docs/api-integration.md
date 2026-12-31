# API Integration

All HTTP requests should go through `@shubamasthu/api-client`.

- Base URL is read from `VITE_API_BASE_URL` (web) or `EXPO_PUBLIC_API_BASE_URL` (mobile).
- Endpoints are centralized in `packages/api-client/src/endpoints/index.ts`.
- Request interceptors attach correlation IDs and auth bearer tokens.
- Errors are normalized into `ApiError` with HTTP `status` and response `data`.
