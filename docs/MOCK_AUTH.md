# Mock authentication

Use these credentials when `NEXT_PUBLIC_USE_MOCK=true` (enabled by default in `.env.development`). The app skips the live auth gateway and signs you in through NextAuth with local fixtures.

## Mock account

| Field | Value |
| --- | --- |
| **Email** | `student@example.com` |
| **Password** | `Mock@1234` |
| **Phone (IR)** | `9123456789` (no leading `0`) |
| **Country** | ایران / `IR` (region id `10` in mock country list) |

### Email login

1. Open `/{locale}/login`
2. Choose the email tab
3. Email: `student@example.com`
4. Password: `Mock@1234`

### Phone login

1. Open `/{locale}/login`
2. Choose the phone tab
3. Country: **ایران**
4. Phone: `9123456789`
5. Password: `Mock@1234`

## Enable / disable

```env
NEXT_PUBLIC_USE_MOCK=true
```

Set to `false` to call the real `NEXT_PUBLIC_API_URL` gateway again. Restart `npm run dev` after changing the flag.

## What mock mode covers

- NextAuth international email / mobile login + token refresh
- Study Finder cascade options and course lists
- Branches filters and lists
- Apply academic options, preview, and insert request id
- Pre-registration religion / marital / province / city options
- Home top branches

Implementation: `src/lib/mock/mockAuth.ts`, wired from `src/auth.ts`.

> **Security:** This account is for local UI work only. Do not use it against staging or production gateways.
