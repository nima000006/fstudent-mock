# Technical overview — F-Student

## Summary

F-Student is a **Next.js 15 App Router** frontend for international student admissions. It uses **React 19**, **next-intl** for multi-locale routing, **NextAuth v5** (JWT + refresh) for international-student login, **TanStack React Query** + Axios for API data, and **Ant Design 5** + **Tailwind CSS** for UI.

A first-class **mock mode** (`NEXT_PUBLIC_USE_MOCK=true`) lets developers exercise pages and option APIs without the staging gateway.

## Stack

| Layer | Choice | Role |
| --- | --- | --- |
| Runtime / UI | React 19, Next.js 15 | App Router, RSC + client islands, Turbopack in `npm run dev` |
| Language | TypeScript | End-to-end typing for API models and forms |
| i18n | next-intl | Locale prefix routing, messages, RTL helpers |
| Auth | next-auth v5 (Auth.js) | Credentials providers, JWT session, refresh token flow |
| Server data | TanStack React Query v5 | Feature hooks under `_api/`, cache & mutations |
| HTTP | Axios (`src/core/http-service`) | Interceptors, 401 → refresh / sign-out |
| Forms / UI kit | Ant Design 5 + custom wrappers | Selects, uploaders, steppers, alerts |
| Styling | Tailwind CSS 3, next-themes | Design tokens, light/dark |
| Validation | zod, react-hook-form (where used) + Ant Design rules | Client validation |
| State | Zustand (notifications), React context (register/forget-password) | Cross-cutting UI state |
| Testing | Jest, Testing Library | Unit / component toolchain |
| Tooling | ESLint, Prettier, Husky, Commitizen, Gulp (icons) | Quality & SVG icon pipeline |
| Deploy | Docker, Helm charts | Container / K8s packaging |

### Compatibility notes

- `@ant-design/v5-patch-for-react-19` is imported in `AntdConfigProviderWrapper` for React 19 compatibility with Ant Design v5.
- Preferred Node version historically documented as **20.8.1**; use a modern LTS compatible with Next 15.

## Architecture

```
Browser
  └─ next-intl locale layout (en | tr | kr | fa | ar)
       ├─ Header / Footer / Theme / Antd App
       ├─ Public pages (home, study-finder, branches, about, auth entry)
       ├─ Protected pages (apply, profile, identity-info)
       └─ NextAuth session (JWT)
              ├─ authorize → live API  OR  mockAuth (USE_MOCK)
              └─ axios http-service → gateway  OR  resolveMock fixtures
```

### Key directories

| Path | Purpose |
| --- | --- |
| `src/app/[locale]/…` | Locale-scoped routes and feature UI |
| `src/app/[locale]/…/_api/` | React Query hooks + endpoint calls |
| `src/…/helper/mock/` | Typed mock fixtures per feature |
| `src/lib/mock/` | Shared mock helpers (`mockRequest`, `mockAuth`, assets) |
| `src/core/http-service/` | Axios client + error strategies |
| `src/auth.ts` | NextAuth providers & JWT/refresh callbacks |
| `src/middleware.ts` | next-intl + auth gate for protected routes |
| `messages/` | Translation JSON per locale |
| `docs/` | Product & engineering documentation |

## Authentication

Providers (Credentials):

- Legacy email / telegram  
- **International email** — primary email login used by the UI  
- **International mobile** — phone + region + password, returns access + refresh tokens  

Session strategy: **JWT**. Access tokens refresh silently near expiry; failed refresh clears session and sends the user to login.

See also: `AUTHENTICATION_FLOW.md`, `AUTH_QUICK_REFERENCE.md`, `AUTH_TESTING_GUIDE.md`, and [Mock authentication](./MOCK_AUTH.md).

## Mock mode

When `NEXT_PUBLIC_USE_MOCK=true`:

1. Option/list `queryFn` / `mutationFn` paths return fixtures via `resolveMock`  
2. NextAuth `authorize` accepts the documented mock user  
3. Token refresh returns local mock tokens  

Generate skeleton fixtures:

```bash
npm run generate:mocks
```

## Environments

| Concern | Variable / file |
| --- | --- |
| API gateway | `NEXT_PUBLIC_API_URL` |
| Auth secret | `AUTH_SECRET` |
| Trust host | `AUTH_TRUST_HOST` |
| Mock flag | `NEXT_PUBLIC_USE_MOCK` |
| Env name | `NEXT_PUBLIC_ENV_NAME` |

Build flavors: `build`, `build:staging`, `build:uat`, `build:production` (via `env-cmd` where configured).

Copy `.env.example` → `.env.development` for local work. **Never commit real secrets.**

## Feature map (frontend)

| Area | Tech notes |
| --- | --- |
| Study Finder | Cascading selects + advance filter mutation + course cards |
| Branches | International region filters + paged/advance filter lists |
| Apply | Multi-step wizard; academic options; uploader; overview finalize |
| Pre-registration | Religion/marital/province/city options; SAORG step |
| Auth | Email/phone forms → server actions → `signIn` |
| Profile | Request lists / counts; session-aware header CTA |

## Quality & delivery

- `npm run lint` / `format` / `type-check` / `test`  
- Husky + lint-staged on commit  
- Commitizen conventional commits (`git cz`)  
- Dockerfile + `helm/` for deployment packaging  

## Related docs

- [Business overview](./BUSINESS_OVERVIEW.md)  
- [Mock authentication](./MOCK_AUTH.md)
