# Routing

## Web (`apps/web`)
- Powered by `react-router-dom` (`createBrowserRouter`).
- Route path constants live in `src/app/router/routePaths.js`.
- Customer routes are defined in `customerRoutes.jsx`, admin routes in `adminRoutes.jsx`.
- Route guards (`ProtectedRoute`, `AdminRoute`, `GuestRoute`) live in `routeGuards.jsx`.

## Mobile (`apps/mobile`)
- Powered by file-based **Expo Router** under `src/app/`.
- Route groups: `(auth)` for login/signup and `(tabs)` for primary bottom-tab navigation.
- Dynamic routes: `product/[productId].tsx`, `orders/[orderId].tsx`, `orders/track/[orderId].tsx`.
