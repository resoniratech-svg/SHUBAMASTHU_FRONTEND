# Component Guidelines

- Place web-wide primitives under `apps/web/src/components/{common,forms,feedback,navigation,data-display}`.
- Place feature-scoped UI, hooks, and API calls under `features/<feature>/`.
- Keep page components thin: compose feature components and handle route params/layout.
- Reuse design tokens from `@shubamasthu/design-tokens` and formatters from `@shubamasthu/utils`.
