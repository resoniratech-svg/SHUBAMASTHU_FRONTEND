# Responsive Design

- Breakpoints are shared in `packages/design-tokens/src/breakpoints.ts`.
- Web layouts use CSS variables in `apps/web/src/styles/globals.css` and responsive rules in `responsive.css`.
- On viewports <= 768px, the desktop navigation switches to `MobileNavigation` and the admin sidebar stacks cleanly above the main panel.
