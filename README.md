# F-Student

International student admissions portal for **Islamic Azad University (IAU)** — discover programs, explore branches, register, and complete multi-step applications with pre-registration.

This repository is a **Next.js frontend** with an optional **mock mode** so you can run the full UI locally without the live API gateway.

## Documentation

| Doc | Description |
| --- | --- |
| [Business overview](./docs/BUSINESS_OVERVIEW.md) | Product, personas, journeys, domain concepts |
| [Technical overview](./docs/TECHNICAL_OVERVIEW.md) | Stack, architecture, auth, mock mode, environments |
| [Mock authentication](./docs/MOCK_AUTH.md) | Local login credentials when mock mode is on |
| [Authentication flow](./AUTHENTICATION_FLOW.md) | Deep dive on JWT refresh & session behavior |
| [Auth quick reference](./AUTH_QUICK_REFERENCE.md) | Short auth implementation notes |
| [Auth testing guide](./AUTH_TESTING_GUIDE.md) | How to test auth scenarios |

## Tech stack (at a glance)

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **next-intl** — locales: `en`, `tr`, `kr`, `fa`, `ar`
- **NextAuth v5** — international email/mobile credentials + refresh tokens
- **TanStack React Query** + **Axios**
- **Ant Design 5** (+ React 19 patch) + **Tailwind CSS** + **next-themes**
- **Zod** / form validation, **Zustand**, Jest

## Quick start

### Requirements

- Node.js **20.8.1+** (LTS recommended)
- npm

### Setup

```bash
git clone <your-repo-url>
cd fstudent-mock
cp .env.example .env.development
npm install
npm run dev
```

App default: [http://localhost:3000](http://localhost:3000)

### Environment

```env
NEXT_PUBLIC_API_URL=https://gateway.staging.example.com
NEXT_PUBLIC_USE_MOCK=true
AUTH_SECRET=<long-random-secret>
AUTH_TRUST_HOST=true
```

| Flag | Effect |
| --- | --- |
| `NEXT_PUBLIC_USE_MOCK=true` | Local fixtures + mock login (no gateway required) |
| `NEXT_PUBLIC_USE_MOCK=false` | Real API / auth against `NEXT_PUBLIC_API_URL` |

## Mock login account

Available when `NEXT_PUBLIC_USE_MOCK=true`:

| | |
| --- | --- |
| **Email** | `student@example.com` |
| **Password** | `Mock@1234` |
| **Phone** | `9123456789` (country: ایران / IR) |

Full details: [docs/MOCK_AUTH.md](./docs/MOCK_AUTH.md)

## Scripts

```bash
npm run dev              # development (Turbopack)
npm run build            # production build
npm run build:staging    # staging env build
npm run build:uat        # uat env build
npm start                # start production server
npm run lint             # ESLint
npm run type-check       # tsc --noEmit
npm run test             # Jest
npm run generate:mocks   # regenerate typed mock skeletons
```

## Product map

- **Home** — brand / apply CTA, IAU story, featured branches  
- **Study Finder** — cascading academic filters → course results → detail  
- **Branches** — campus directory & filters  
- **Apply** — academic info → documents → overview (auth required)  
- **Pre-registration** — additional info → SAORG → fees  
- **Auth** — register, login, forget password, identity info  
- **Profile** — requests & account  
- **About** — institution, leadership, contact  

## Project structure (simplified)

```text
src/
  app/[locale]/          # routes & feature UI
  auth.ts                # NextAuth providers & JWT
  core/http-service/     # Axios client
  lib/mock/              # mock auth, request helper, assets
  middleware.ts          # i18n + auth gates
messages/                # next-intl catalogs
docs/                    # product & engineering docs
```

## Contributing

```bash
npm install -g commitizen   # optional
git add .
git cz                      # conventional commits
```

Use meaningful PRs; keep secrets out of git (`.env*` is ignored except `.env.example`).

## License

Private / university project — all rights reserved unless otherwise stated.
