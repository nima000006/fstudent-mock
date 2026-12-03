# F-Student demo

A portfolio demo of a multilingual international-student admissions flow. Browse programmes and campuses, explore the study finder and try a simulated multi-step application. The demo does not submit university applications, send notifications or process payments.

**Stack:** Next.js 15 App Router, React 19, TypeScript, next-intl, Auth.js, TanStack Query, Ant Design and Tailwind CSS.

## Try the demo

- Choose **Try the sample account** on the sign-in screen. The sample account works without a database; it still needs the app's Auth.js secret.
- To try registration, use a fictional name and an address such as `reviewer@example.com`. The app accepts only `example.com`, `example.org`, `example.net` or `.test` addresses. Set a fictional password, then sign in with your new account. No verification email, password reset email or SMS is sent.
- Demo sessions expire after eight hours. Do not enter real applicant information or upload actual documents.

## Run locally

Use **Node.js 24 LTS** and npm as the recommended development runtime. This repo has no separate Node engine pin; its locked Next.js 15 package declares `^18.18.0 || ^19.8.0 || >=20.0.0`.

```bash
npm ci
npm run dev
```

Before running the app, put the following settings in an untracked `.env.local` file:

```dotenv
NEXT_PUBLIC_USE_MOCK=true
AUTH_SECRET=<unique-random-secret>
AUTH_TRUST_HOST=true
```

Open [http://localhost:3000/en](http://localhost:3000/en). Do not point a demo at the live gateway. For registration and password sign-in, create a **separate PostgreSQL database for F-Student**, apply the demo schema and set server-only `DEMO_DATABASE_URL`. The sample account does not require this step. Follow the [isolated database setup](./scripts/demo-db/README.md); never connect to a real application database or the Admin Panel demo database.

## Checks and documentation

- `npm run type-check` runs TypeScript; `npm run build` builds the app with its current environment.
- `npm test -- --runInBand` runs the Jest suite; `node --experimental-transform-types --test scripts/demo-db/accounts.test.mjs` runs the focused demo-account tests (with optional disposable database coverage).
- [Business overview](./docs/BUSINESS_OVERVIEW.md) and [technical overview](./docs/TECHNICAL_OVERVIEW.md).
