# Business overview — F-Student

## Product

**F-Student** is the public web portal for **international students** who want to discover programs and apply to **Islamic Azad University (IAU / Azad University)**.

It turns a fragmented admissions journey—browse campuses, find a field of study, prove identity, upload documents, and complete pre-registration (including SAORG-related steps)—into a guided, multi-locale experience.

## Who it serves

| Persona | Need |
| --- | --- |
| Prospective international student | Find a degree/field/branch/semester that fits, then apply |
| Applicant mid-process | Resume documents, overview, pre-registration, fees |
| Returning student | Log in, track request status on profile |
| University / ops stakeholders | Consistent funnel from marketing pages → authenticated apply |

## Value proposition

- **Discover** — Study Finder and Branches make IAU’s academic and campus footprint searchable
- **Apply with confidence** — Stepper flows for academic info, documents, and overview before finalize
- **Operate internationally** — Locales for English, Turkish, Korean, Persian, and Arabic (RTL where needed)
- **Stay informed** — About page carries institutional story, leadership, and contact

## Core journeys

### 1. Discover programs (Study Finder)

1. Pick a study group / category  
2. Cascade filters: degree → field → branch → semester → country → province  
3. Review matching courses and open detail  
4. Continue toward apply (auth required for the application wizard)

### 2. Explore campuses (Branches)

Browse and filter IAU branches (including international regions), with map-oriented location context where available.

### 3. Create account & identity

1. Multi-step **register** (email/phone verification, identity basics)  
2. **Login** via email or mobile (international-student auth APIs)  
3. Optional **forget-password** recovery  
4. **Identity info** aligned with passport data before / during apply

### 4. Apply & pre-register

**Apply phase**

1. Academic & residential information  
2. Document upload  
3. Overview / finalize request  

**Pre-registration phase**

1. Additional personal details  
2. SAORG confirmation  
3. Fee / payment-related steps  

### 5. Track progress (Profile)

Authenticated dashboard for user info and application request statuses (pending, confirmed, returned, rejected, etc.).

## Domain concepts

| Concept | Meaning in product |
| --- | --- |
| Branch | Campus / site of IAU (domestic or international) |
| Degree | Academic level (associate, bachelor, master, doctorate, …) |
| Field of study | Program / major under a degree and study group |
| Semester | Intake window for a course offering |
| Citizenship / residence | Used in academic and additional-info forms |
| SAORG | Regulatory / confirmation step in Iranian international admissions |
| Request | A student’s application record through the funnel |

## Locales & markets

**Active UI locales:** `en`, `tr`, `kr`, `fa`, `ar` (default `en`).

Persian and Arabic use RTL layout. Additional message catalogs may exist for future markets (e.g. `de`, `es`, `fr`, `ja`, `ru`) without being enabled in routing yet.

## Success metrics (product lens)

- Study Finder → detail → authenticated apply conversion  
- Registration completion through verification steps  
- Document upload completion rate  
- Pre-registration / finalize completion  
- Return visits to profile for request status  

## Out of scope (this frontend mock)

- Live payment settlement with production PSP  
- Back-office / admin consoles  
- Full CMS for news / living-in-Iran content (nav items may be planned but not active)

## Related docs

- [Technical overview](./TECHNICAL_OVERVIEW.md)  
- [Mock authentication](./MOCK_AUTH.md)  
- Auth deep-dives in repo root: `AUTHENTICATION_FLOW.md`, `AUTH_QUICK_REFERENCE.md`, `AUTH_TESTING_GUIDE.md`
