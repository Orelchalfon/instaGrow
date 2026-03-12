# InstaGrow Frontend

Meta Growth — InstaGrow frontend, built with Vite, React, TypeScript, shadcn-ui, and Tailwind CSS.

## Local development

**Requirements**

- Node.js (LTS recommended)
- pnpm (preferred package manager)

Install pnpm globally if you don’t have it:

```sh
npm install -g pnpm
```

Clone and run:

```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

pnpm install
pnpm dev
```

## Scripts

- `pnpm dev` — start the Vite dev server
- `pnpm build` — production build
- `pnpm preview` — preview the production build
- `pnpm lint` — run ESLint
- `pnpm test` — run unit tests with Vitest

## Testing

Playwright is configured in `playwright.config.ts`. E2E tests can import `test` and `expect` from `playwright-fixture.ts`.

Run tests:

```sh
pnpm test
```
