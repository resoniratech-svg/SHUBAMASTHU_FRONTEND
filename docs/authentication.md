# Authentication

- Web auth state is managed in `apps/web/src/app/providers/AuthProvider.jsx`.
- Guard private customer routes with `ProtectedRoute` and admin routes with `AdminRoute`.
- Pass an async token getter to `createApiClient({ baseUrl, getAuthToken })` so both web and mobile securely attach bearer tokens.
- Never store sensitive secrets in `.env` files committed to Git.
