# 🔄 Enable account sync (Supabase) — ~5 minutes, free

Right now the app saves everything on the device you use it on. Follow these steps once
to get email/password accounts with automatic sync across your phone + laptop.

## 1. Create the project
1. Go to https://supabase.com → **Start your project** → sign up (free).
2. **New project** → name it `tritrack`, pick any region close to you, set a database password (you won't need it again).
3. Wait ~1 minute for it to provision.

## 2. Create the storage table
1. In the left sidebar open **SQL Editor** → **New query**.
2. Paste this entire block and hit **Run**:

```sql
create table if not exists public.tracker_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.tracker_state enable row level security;

create policy "own row select" on public.tracker_state
  for select using (auth.uid() = user_id);
create policy "own row insert" on public.tracker_state
  for insert with check (auth.uid() = user_id);
create policy "own row update" on public.tracker_state
  for update using (auth.uid() = user_id);
```

## 3. (Recommended) Simplify email signup
1. **Authentication → Sign In / Up → Email** — you can turn **off** "Confirm email"
   so your account works instantly without clicking an email link. (It's just you using this.)

## 4. Copy your keys into the app
1. **Project Settings → API**: copy the **Project URL** and the **anon / public** key.
2. Open `js/config.js` in this project and paste them:

```js
export const SUPABASE_URL = 'https://xxxx.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJ...';
```

(Or just paste the two values to Claude and I'll wire them in and redeploy.)

## 5. Redeploy
Commit + push (GitHub Pages redeploys automatically), then open the app →
**Account** tab → **Create account**. Sign in with the same account on your phone
and laptop and your progress syncs automatically.

### How sync behaves
- The app is **local-first**: everything works offline; changes push ~1.5s after you tap.
- It re-syncs whenever you open/return to the app.
- Merging is safe: a task checked on either device stays checked; counters keep the higher number.
- The anon key is safe to be public — row-level security means each account can only ever read/write its own data.
