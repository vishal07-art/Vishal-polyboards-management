# Vishal Polyboards — Management System

A Next.js app for managing employees, attendance/payroll, daily production, raw
materials, purchase bills, customers, billing/sales invoices, and customer
payments. Data is stored in **Supabase** (Postgres) and protected by **Supabase
Auth** + Row Level Security. Full CRUD, ready to deploy on **Vercel**.

Your original single-file UI is preserved 1:1 — only the storage layer
(localStorage → Supabase) and the login (local password → Supabase Auth) changed.

---

## 1. One-time Supabase setup

### a) Create the tables
1. Open your project → **SQL Editor** → **New query**.
2. Paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
   This creates all 8 tables, turns on Row Level Security, and adds a policy
   that lets any signed-in user read/write.

### b) Create a login account
The app is **sign-in only** (no public sign-up), so create your user once:
1. Project → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter an email + password and **tick "Auto Confirm User"** (so it works immediately).
3. That email + password is what you'll use on the login screen.

> To add more staff logins later, repeat step (b). To allow self sign-up instead,
> turn on email confirmations and an SMTP sender in **Authentication → Providers → Email**.

---

## 2. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 and sign in with the account you created.

`.env.local` is already filled in with your project URL and publishable key:

```
NEXT_PUBLIC_SUPABASE_URL=https://clfgdnkfcdxflcqrbwhi.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_qIxGbDaA0CQU2bTQKVaijg_gTMIWS10
```

---

## 3. Deploy to Vercel

**Option A — Git (recommended):**
1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset auto-detects **Next.js**. In **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://clfgdnkfcdxflcqrbwhi.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `sb_publishable_qIxGbDaA0CQU2bTQKVaijg_gTMIWS10`
4. **Deploy**.

**Option B — CLI:**
```bash
npm i -g vercel
vercel            # follow prompts
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel --prod
```

After deploying, add your Vercel URL under Supabase → **Authentication → URL
Configuration → Site URL / Redirect URLs** (good practice, and required if you
later enable email links).

---

## How it works

| Layer | What it does |
|-------|--------------|
| `app/markup.js` | Your original HTML UI (auto-generated, kept 1:1). |
| `app/globals.css` | Your original styles. |
| `app/appLogic.js` | All CRUD + render logic. Reads from an in-memory cache that is hydrated from Supabase on load and write-through updated on every add/delete. |
| `lib/supabaseClient.js` | Browser Supabase client (URL + publishable key). |
| `supabase/schema.sql` | Tables + RLS policies. |

**Tables:** `employees`, `attendance`, `production`, `materials`, `purchases`,
`customers`, `invoices`, `payments`. Every form field maps to a column; the
Dashboard, Reports, payroll and dues figures are computed from this data.

**Backup/Restore** (Settings tab) still works: export downloads a JSON snapshot;
import upserts it back into Supabase.

---

## Security notes
- The publishable/anon key is **meant** to be public — it can do nothing without
  a valid login because RLS only grants access to the `authenticated` role.
- Keep `DATABASE_URL` and any service-role key **secret** — never commit them to
  a public repo. `.env*.local` is git-ignored.
