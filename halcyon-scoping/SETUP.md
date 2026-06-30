# Halcyon Partners — Plastic Credit Scoping App

## What this is

A Next.js web app that serves as the Halcyon Partners client intake portal. It guides project owners through a 6-step scoping questionnaire mapped directly to Verra's Pre-Engagement RFI requirements (RFI-001 to RFI-021), flags conformance blockers and cautions, and outputs a structured JSON payload ready for the financial model.

---

## Running locally (first time)

You need **Node.js 18+** installed. If you don't have it: https://nodejs.org/en/download

Open a Terminal and run:

```bash
cd "halcyon-scoping"
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

---

## Project structure

```
halcyon-scoping/
├── app/
│   ├── layout.tsx          ← HTML shell, fonts, metadata
│   ├── page.tsx            ← Landing page (/)
│   ├── globals.css         ← Tailwind + custom styles
│   ├── scoping/
│   │   └── page.tsx        ← Multi-step form (/scoping)
│   └── api/submit/
│       └── route.ts        ← API endpoint (/api/submit)
├── components/scoping/
│   ├── StepOrganisation.tsx   ← RFI-001–003
│   ├── StepProject.tsx        ← RFI-004–010
│   ├── StepRights.tsx         ← RFI-011–012
│   ├── StepBaseline.tsx       ← RFI-013–015
│   ├── StepStakeholders.tsx   ← RFI-016–017
│   ├── StepCommercial.tsx     ← RFI-018–021
│   └── ResultsScreen.tsx      ← Conformance report + CTA
├── lib/
│   ├── rfi-config.ts       ← All 21 RFI items + step config
│   └── blocker-logic.ts    ← Verra conformance rules engine
└── package.json
```

---

## Key files to customise

### Branding (`app/page.tsx`)
- Update `info@halcyon-partners.net` email
- Add your logo/brand assets to `/public/`
- Adjust hero copy and stats

### Blocker rules (`lib/blocker-logic.ts`)
- All Verra conformance checks live here
- Add new checks as the standard evolves
- Each check produces a `ConformanceFlag` with severity: `"blocker" | "caution" | "ok"`

### API integration (`app/api/submit/route.ts`)
- The `financialModelPayload` object is already structured for downstream use
- Look for the comment `── Extend here to: ──` to add:
  - Database saves
  - Email notifications (Resend, SendGrid)
  - CRM push (HubSpot, Salesforce)
  - Financial model trigger

---

## Deploying to the web (Vercel — recommended)

1. Push this folder to a GitHub repository
2. Go to https://vercel.com and connect the repo
3. Click Deploy — no configuration needed
4. Your app is live at `yourproject.vercel.app`

To use a custom domain (e.g. `scoping.halcyon-partners.com`), add it in the Vercel dashboard under Settings > Domains.

---

## Financial model integration

When a form is submitted, `/api/submit` receives the full `financialModelPayload` JSON. The key fields for the `/plastic-recycling-financial-model` skill are:

```json
{
  "projectName": "...",
  "projectCountry": "...",
  "projectStartDate": "...",
  "creditType": "Collection | Recycling | Both",
  "collectionTonnesPerYear": 0,
  "recyclingTonnesPerYear": 0,
  "totalTonnesPerYear": 0,
  "methodologies": ["PWRM0001", "PWRM0002"],
  "creditingPeriod": "7_year | 10_year",
  "readyForFinancialModel": true
}
```

Pipe this JSON into the financial model to pre-populate the Project Alpha inputs.
