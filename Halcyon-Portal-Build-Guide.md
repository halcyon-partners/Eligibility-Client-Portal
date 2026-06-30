# Halcyon Partners — Client Portal Build Guide

**Your tools:** Claude (Cowork) · GitHub · Vercel · Supabase  
**Your goal:** A live, password-protected client portal where clients register, run a free Verra eligibility check, manage their project, upload documents, and track progress.

---

## Understanding the Stack (Plain English)

Here is what each tool does and when you use it:

| Tool | What it does | When you use it |
|------|-------------|-----------------|
| **Claude / Cowork** | Writes and edits all your code, runs terminal commands, pushes to GitHub | Every time you want to build or change something — just describe it |
| **GitHub** | Saves your code online and tracks changes | Automatically — Claude handles this |
| **Vercel** | Publishes your code to the internet | Automatically every time Claude pushes to GitHub |
| **Supabase** | Manages client logins, stores data, stores files | Once set up, works invisibly in the background |
| **Your browser** | Where you see the live result | After every push — Vercel gives you a live URL |

**You do not need a separate code editor.** Claude writes and edits all files directly. Vercel gives you a live preview URL for every push so you can see changes without running anything locally.

**How they connect:**  
You describe what you want in this chat → Claude writes the code and pushes to GitHub → Vercel automatically deploys it live → your site talks to Supabase for login and data.

---

## Architecture at a Glance

```
Client's browser
      │
      ▼
Vercel (your live website)
      │  Next.js app (halcyon-scoping/)
      │
      ├── /                    → Marketing / eligibility check
      ├── /login               → Magic link login
      ├── /portal              → Client dashboard (protected)
      ├── /portal/eligibility  → Eligibility quiz
      ├── /portal/scoping      → Full scoping form
      ├── /portal/documents    → Upload / download files
      └── /api/*               → Server actions (Supabase calls)
            │
            ▼
      Supabase
      ├── Auth     → Who is this client? Are they logged in?
      ├── Database → Project data, answers, statuses
      └── Storage  → Documents (PDFs, scoping reports)
```

---

## Phase 0 — Accounts Setup (Do This First)

All of these are done in your browser — no coding required.

### 0.1 — GitHub account
1. Go to **github.com** → Sign up (or sign in if you have one)
2. Create a new repository called **Scoping-Questionnaire** (set to private, no README)
3. Copy the repository URL — you'll need it shortly

### 0.2 — Vercel account
1. Go to **vercel.com** → Click "Sign up" → choose "Continue with GitHub"
2. This links Vercel to GitHub — every push automatically goes live. Nothing else to do here yet.

### 0.3 — Supabase account
1. Go to **supabase.com** → Sign up (free)
2. Click "New project" → Name it `halcyon-portal`
3. Choose a strong database password and save it somewhere safe
4. Choose a region close to you (EU West or US East)
5. Wait ~2 minutes for the project to spin up
6. When ready, go to **Settings → API** and copy:
   - `Project URL` (looks like `https://xxxxx.supabase.co`)
   - `anon public` key (long string starting with `eyJ...`)
7. Keep this browser tab open — you'll need these values shortly

---

## Phase 1 — Push Your Project to GitHub and Vercel

### Claude prompt — paste this into your Cowork chat:

```
Please push the halcyon-scoping Next.js project to my GitHub repository at:
https://github.com/halcyon-partners/Scoping-Questionnaire.git

Use the name "halcyon-partners" and email "charlieparker0612@gmail.com".
```

### Connect Vercel to GitHub

1. Go to **vercel.com/dashboard** → "Add New Project"
2. Click "Import Git Repository" → select `Scoping-Questionnaire`
3. Framework: **Next.js** (Vercel detects this automatically)
4. Click **Deploy**

Your site is now live at a URL like `https://scoping-questionnaire.vercel.app`

> Every time Claude pushes a change to GitHub from now on, Vercel automatically redeploys. You will also get a unique preview URL for each push so you can check changes before they go to your main URL.

### Add a custom domain (optional, do later)
In Vercel project settings → Domains → add `portal.halcyonpartners.com`

---

## Phase 2 — Install Supabase in Your Project

### Claude prompt:

```
Please do the following to my halcyon-scoping Next.js project:

1. Install @supabase/supabase-js and @supabase/ssr via npm

2. Create a .env.local file with:
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

   (I will paste the real values — use these as placeholders for now)

3. Add .env.local to .gitignore so it never goes to GitHub

4. Create lib/supabase.ts that exports:
   - createClient() for use in client components
   - createServerClient() for use in server components and API routes
   Using @supabase/ssr

5. Show me what to paste into the .env.local file so I can replace 
   the placeholders with my real Supabase values
```

After Claude creates the file, paste in your real Supabase URL and anon key.

### Add your keys to Vercel too

1. Go to Vercel → your project → **Settings → Environment Variables**
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` with the same values from Supabase
3. Click Save — Vercel will redeploy automatically

---

## Phase 3 — Set Up Client Authentication (Magic Link Login)

Magic link login means: the client enters their email → they receive a link → clicking it logs them in. No password needed.

### 3.1 — Enable magic links in Supabase

1. In Supabase dashboard → **Authentication → Providers**
2. Email is enabled by default — no changes needed
3. Go to **Authentication → Email Templates** → customise the magic link email with Halcyon branding if you like

### 3.2 — Build the login page

Claude prompt:

```
Build a login page at app/login/page.tsx for my Next.js 14 + Supabase app.

Requirements:
- Page background colour #0D3D3D (ocean), card is white, border radius 20px
- Font: Plus Jakarta Sans (already in globals)
- Halcyon Partners logo at top (use the SVG already in the project)
- Heading: "Sign in to your portal"
- Single email input field
- Button: "Send magic link" — calls supabase.auth.signInWithOtp({ email })
- On success show: "Check your email — we've sent you a sign-in link"
- On error show the error message in red
- Below the form: link to /eligibility-check for unregistered users
  ("New here? Run a free eligibility check first →")
- HP colours: --teal #2A7F7F, --gold #E8A020, --ocean #0D3D3D, --parchment #F7F5F0
```

### 3.3 — Handle the magic link redirect

Claude prompt:

```
Create an auth callback route at app/auth/callback/route.ts for Next.js 14 
App Router + Supabase SSR. It should:
- Exchange the code in the URL for a Supabase session
- Redirect to /portal on success
- Redirect to /login?error=auth_failed on failure
```

### 3.4 — Protect the portal

Claude prompt:

```
Create a Next.js 14 middleware file (middleware.ts in the project root) that:
- Uses Supabase SSR to check if the user has a valid session
- Allows public access to: /, /login, /auth/callback, /eligibility-check
- Redirects unauthenticated users to /login for any /portal/* routes
- Passes the Supabase session to all server components via cookies
```

### 3.5 — Set the redirect URL in Supabase

1. Supabase → **Authentication → URL Configuration**
2. Set **Site URL** to your Vercel URL: `https://scoping-questionnaire.vercel.app`
3. Add to **Redirect URLs**: `https://scoping-questionnaire.vercel.app/auth/callback`

### 3.6 — Test it

Ask Claude to push to GitHub:

```
Please push the latest changes to GitHub with commit message "Add Supabase auth"
```

Then visit your live Vercel URL → go to `/login` → enter your email → check your inbox → click the link → you should land on `/portal`.

---

## Phase 4 — Set Up the Database

### 4.1 — Create the database tables

In Supabase → **SQL Editor** → New Query → paste and click Run:

```sql
-- Projects table
create table projects (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  user_id uuid references auth.users(id) on delete cascade,
  project_name text not null,
  country text,
  activity_types text[],
  status text default 'eligibility_check',
  eligibility_answers jsonb,
  scoping_answers jsonb,
  notes text
);

-- Row Level Security: clients only see their own projects
alter table projects enable row level security;

create policy "Users can view own projects"
  on projects for select using (auth.uid() = user_id);

create policy "Users can insert own projects"
  on projects for insert with check (auth.uid() = user_id);

create policy "Users can update own projects"
  on projects for update using (auth.uid() = user_id);
```

### 4.2 — Create the documents table

```sql
create table documents (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  project_id uuid references projects(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  file_name text not null,
  file_path text not null,
  file_size bigint,
  document_type text,
  uploaded_by text default 'client'
);

alter table documents enable row level security;

create policy "Users can view own documents"
  on documents for select using (auth.uid() = user_id);

create policy "Users can insert own documents"
  on documents for insert with check (auth.uid() = user_id);
```

### 4.3 — Set up Supabase Storage

1. In Supabase → **Storage** → "Create new bucket"
2. Name it `project-documents`, set to **Private**
3. Go to **Storage → Policies** → run in SQL Editor:

```sql
create policy "Users can upload own documents"
  on storage.objects for insert
  with check (auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can view own documents"
  on storage.objects for select
  using (auth.uid()::text = (storage.foldername(name))[1]);
```

---

## Phase 5 — Build the Client Portal

### 5.1 — Portal layout and sidebar

Claude prompt:

```
Build a portal layout at app/portal/layout.tsx for my Next.js 14 + Supabase app.

It should:
- Fetch the current user from Supabase server-side, redirect to /login if no session
- Left sidebar (220px, background #0D3D3D) with:
  - Halcyon Partners logo at top
  - Navigation: My Projects, Documents, Messages, Eligibility Check, Scoping Form, Settings
  - Current user email + avatar initials at the bottom
  - Sign out button (calls supabase.auth.signOut() then redirects to /login)
- Main content area (background #F7F5F0) with a top bar showing the page title
- Font: Plus Jakarta Sans
- HP colours: teal #2A7F7F, gold #E8A020, ocean #0D3D3D, parchment #F7F5F0, border #E0DDD6

Match the visual style of halcyon-portal.html already in the project folder.
```

### 5.2 — Projects dashboard

Claude prompt:

```
Build the main portal dashboard at app/portal/page.tsx for Next.js 14 + Supabase.

It should:
- Fetch all projects for the current user from the Supabase projects table
- Show a welcome banner with the user's first name and "Start new project" button
- Stat cards: total projects, estimated annual credits, credit revenue range ($200-$800/credit), next action
- Projects table: Project Name, Country, Activity, Submission Date, Status, Action button
- Status pills: Eligibility Check (amber), Scoping (teal), Under Review (purple), Validated (green)
- Empty state if no projects: prompt to run eligibility check
- "Create New Project" modal: asks for project name, country, activity type
  On submit: insert to Supabase projects table, redirect to /portal/eligibility-check?project=[id]

Match the style of halcyon-portal.html in the project folder.
```

---

## Phase 6 — Wire Up the Eligibility Check

Claude prompt:

```
Convert the eligibility check in halcyon-eligibility-check.html into a 
Next.js page at app/portal/eligibility-check/page.tsx.

Keep the same 8-question quiz (full-page per question, slide transitions, 
progress bar, back/next/submit buttons). Copy the questions and conformance 
logic from the HTML file, converting vanilla JS to React useState.

When the user submits:
1. Run the conformance check
2. Save answers and result to Supabase: update projects table where 
   id = searchParams.get('project')
   Set eligibility_answers = answers, status = result status
3. Show the results screen (same design as the HTML version)
4. If eligible or needs_review: show "Continue to full scoping →" 
   linking to /portal/scoping?project=[id]

HP colours and Plus Jakarta Sans throughout.
```

---

## Phase 7 — Document Upload and Download

Claude prompt:

```
Build a documents page at app/portal/documents/page.tsx.

It should:
- List all documents for the current user from the Supabase documents table, grouped by project
- Each document shows: file name, type, upload date, file size, download button
- File upload area: drag-and-drop or click to browse, accepts PDF/DOCX/XLSX/PNG/JPG
- On upload:
  1. Upload to Supabase Storage at path: {user_id}/{project_id}/{filename}
  2. Insert record into documents table
  3. Refresh the list
- Download: generate a signed URL from Supabase Storage (valid 60 minutes)
- Locked placeholders for Halcyon-generated documents (Financial Model, Business Case)
  showing "Awaiting scoping completion"

HP brand throughout.
```

---

## Phase 8 — Client Registration Flow

Claude prompt:

```
Create a public eligibility check at app/eligibility-check/page.tsx 
(publicly accessible — no login required).

Identical to the portal version but:
- At the results screen, if eligible or needs_review, show:
  "Create your free Halcyon account to save your results →"
- That button links to /register and passes the answers in sessionStorage

Then create a registration page at app/register/page.tsx:
- Form: full name, company name, email, country
- On submit: call supabase.auth.signInWithOtp({ email, options: { data: { name, company, country } } })
- Confirmation: "Check your email — click the link to activate your account"

HP brand on both pages (ocean background, white card).
```

---

## Phase 9 — Deploy and Test

### Push everything

Tell Claude:

```
Please push all the latest changes to GitHub with commit message 
"Add portal, auth, eligibility check, documents"
```

Vercel redeploys automatically — about 60 seconds.

### End-to-end test checklist

- [ ] Live URL loads the public page
- [ ] Click "Run free eligibility check" → quiz works → shows results
- [ ] Click "Create account" → enter email → receive magic link
- [ ] Click magic link → land on `/portal`
- [ ] Create a new project → completes eligibility check → result saved
- [ ] Upload a document → appears in documents page
- [ ] Sign out → redirected to login
- [ ] Sign back in → data still there

---

## Phase 10 — Adding New Modules

Once the core portal is live, every new module follows the same pattern.

### How to add any new module

**Step 1:** Tell Claude what you want in plain English (use the prompt template below)  
**Step 2:** Claude creates the page, adds it to the sidebar, and sets up the database  
**Step 3:** Claude pushes to GitHub → Vercel deploys → you check the live preview  

### Claude prompt template for new modules

```
Add a new module to my Halcyon Partners Next.js portal.

Module name: [e.g. "Project Validation Tracker"]
Page location: app/portal/validation/page.tsx

What it should do:
[Describe in plain English, e.g.:
"Show a checklist of all Verra validation requirements. Each item can be 
marked complete. Show progress as a percentage. Allow documents to be 
attached to each checklist item. Show an overall validation readiness score."]

Data to store:
[e.g. "A validation_checklist table with: id, project_id, item_name, 
status (pending/in_progress/complete), notes, document_id"]

Also:
- Add it to the portal sidebar navigation
- Match the existing portal design (HP colours, Plus Jakarta Sans, same card/button styles)
- Give me the SQL to run in Supabase to create any new tables needed
```

### Suggested next modules

| Module | What it does | Priority |
|--------|-------------|----------|
| **Scoping Form** | Full 21-question RFI — convert halcyon-scoping.html to Next.js | High |
| **Financial Model Viewer** | Show financial model outputs (charts, projections) in the portal | High |
| **Validation Checklist** | Track Verra validation requirements with document attachments | Medium |
| **Project Timeline** | Visual timeline from registration to credit issuance | Medium |
| **Messaging** | Secure messaging between client and Halcyon team | Medium |
| **Credit Issuance Tracker** | Track issued credits, vintages, retirement status | Later |
| **Team access** | Allow clients to invite team members to their project | Later |

---

## Quick Reference — Claude Prompts Cheat Sheet

Paste these into your Cowork chat whenever you need them.

### Fix a bug
```
I'm seeing this error on my live site: [paste error message]

It seems to be in [describe what page or action causes it].

Please find the cause and fix it, then push to GitHub.
```

### Add a new field to a form
```
In my Halcyon portal, add a new field to [form name]:

- Label: [e.g. "Annual revenue"]
- Type: [text / dropdown / checkbox / date]
- Options if dropdown: [list them]
- Required: yes / no
- Save to Supabase column: [column name] in the [table name] table

Wire it up fully so it saves and loads correctly, then push to GitHub.
```

### Add a new database column
```
Add a new column called [column_name] (type: text / integer / boolean / jsonb) 
to the [table_name] table in Supabase.

Give me:
1. The SQL to run in Supabase SQL Editor
2. The updated TypeScript type
3. The code change to read/write this column in [describe the page]

Then update the code and push to GitHub.
```

### Make something look right
```
This part of my portal doesn't look right: [describe or screenshot]

Please fix the styling. Use:
- Font: Plus Jakarta Sans
- Background: #F7F5F0 (parchment) for pages, #fff for cards
- Primary: #2A7F7F (teal), Accent: #E8A020 (gold), Dark: #0D3D3D (ocean)
- Border: 1px solid #E0DDD6, border-radius: 12px cards / 8px buttons

Then push to GitHub.
```

### Save and deploy
```
Please push all current changes to GitHub with commit message "[describe what changed]"
```

---

## Troubleshooting

| Problem | What to do |
|---------|-----------|
| Magic link goes to wrong URL | Supabase → Auth → URL Configuration → check Site URL matches your Vercel URL |
| Page shows but data doesn't load | Check Supabase → Table Editor → check the table has data and RLS policies are correct |
| Vercel deploy failed | Vercel dashboard → Deployments → click the failed deploy → read the error → paste it to Claude |
| Client can't log in | Supabase → Auth → Users — does their email appear? Check their spam folder |
| Environment variable error | Check Vercel → Settings → Environment Variables — both Supabase keys must be there |
| Something looks broken on mobile | Tell Claude: "Please make [page name] fully responsive for mobile screens" |

---

## Summary — Build Order

| Phase | What you do | What Claude does |
|-------|------------|-----------------|
| 0 | Create GitHub, Vercel, Supabase accounts | — |
| 1 | Connect Vercel to GitHub | Push code to GitHub |
| 2 | Paste Supabase keys into Vercel | Install Supabase, create lib/supabase.ts |
| 3 | Enable email auth in Supabase, set redirect URL | Build login page, auth callback, middleware |
| 4 | Run SQL in Supabase SQL Editor | — |
| 5 | — | Build portal layout and dashboard |
| 6 | — | Wire up eligibility check to Supabase |
| 7 | — | Build document upload/download |
| 8 | — | Build public registration flow |
| 9 | Test end-to-end on live URL | Push all changes to GitHub |
| 10+ | Describe the next module | Build and deploy it |

---

*Halcyon Partners · Internal build reference · Confidential*
