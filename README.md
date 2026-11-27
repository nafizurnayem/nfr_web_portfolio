# Md Nafizur Nayem — Portfolio Webapp

A full-stack portfolio for Md Nafizur Nayem (AI/ML researcher, NLP & LLM developer, robotics engineer) with a "Neural Console" AI/ML UI, a modular FastAPI backend, and a Next.js (App Router) frontend. Built from `PORTFOLIO_PLAN.md`.

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, React Hook Form + Zod
- **Backend:** FastAPI, SQLAlchemy 2, Pydantic v2, Argon2 password hashing, JWT, slowapi rate limiting, bleach sanitization
- **Database:** SQLite by default for local dev (zero-config). PostgreSQL supported via `DATABASE_URL`.
- **Demo:** Plant-disease classifier upload page with deterministic placeholder predictions, ready to swap for a real model.

## Folder structure

```
portfolio-webapp/
  frontend/          # Next.js app
    app/             # App Router pages (/, /projects, /demos, /resume, /contact)
    components/      # UI primitives (terminal hero, project card, contact form, …)
    lib/             # API client + identity config
    public/
  backend/           # FastAPI app
    app/
      api/routes/    # health, projects, skills, blog, contact, demos, admin
      core/          # config, security, errors, rate_limit
      db/            # session + seed
      models/        # SQLAlchemy ORM
      schemas/       # Pydantic schemas
      services/      # sanitize helper, future services
    requirements.txt
    .env.example
  PORTFOLIO_PLAN.md
  README.md
```

## Quick start (Windows / PowerShell)

### 1. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
copy .env.example .env       # edit values; defaults work for local dev
.\.venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

The first run creates `portfolio.db` (SQLite) and seeds an admin user, projects, skills, and blog posts.

- API: <http://127.0.0.1:8000/api>
- OpenAPI docs: <http://127.0.0.1:8000/docs>
- Default admin: whatever `ADMIN_EMAIL` / `ADMIN_INITIAL_PASSWORD` are set to in `backend/.env`.
  The local `.env` ships with randomly generated values — read them with
  `Select-String ADMIN_ backend\.env` (PowerShell) or `grep ADMIN_ backend/.env`.
- Readiness probe (checks the database): <http://127.0.0.1:8000/api/health/ready>
- Interactive docs are automatically disabled when `APP_ENV=production`.

### 2. Frontend

In a new terminal:

```powershell
cd frontend
npm install
copy .env.local.example .env.local
npm run dev
```

Open <http://localhost:3000>.

## Linux / macOS

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

## Personalize

1. Open `frontend/lib/identity.ts` and replace `name`, `title`, `tagline`, `email`, `github`, `linkedin`, `resumeUrl`, `initials`, `location`.
2. Update the public résumé facts in `frontend/lib/data/resume.ts`. The `/resume` page has a **Print / save PDF** button and a light print layout. The original CV documents in `CV's/` and CV/résumé files are ignored by Git; the website does not depend on them being deployed.
3. Update `frontend/lib/data/projects.ts` and `frontend/lib/data/skills.ts` for the website, and keep fresh-database seeds in `backend/app/db/seed.py` aligned. The November 2026 snapshot includes 19 original public GitHub projects and 72 CV/repository-supported skills. Existing databases are not overwritten by seeding.
4. Update `.env` (backend) with real `JWT_SECRET_KEY`, `ADMIN_INITIAL_PASSWORD`, SMTP settings, and `CORS_ORIGINS` for your deployed domain.

## API endpoints

Public:

- `GET /api/health`
- `GET /api/projects?category=&featured=&limit=&offset=`
- `GET /api/projects/{slug}`
- `GET /api/skills`
- `GET /api/blog-posts` (still served; no frontend page consumes it)
- `GET /api/blog-posts/{slug}` (still served; no frontend page consumes it)
- `POST /api/contact` (rate-limited, honeypot, sanitized)
- `POST /api/demos/plant-disease` (multipart upload, MIME/magic-bytes verified, 4 MB cap, rate-limited)

Admin (Bearer token via `POST /api/admin/login`):

- `POST /api/admin/projects`
- `PATCH /api/admin/projects/{id}`
- `DELETE /api/admin/projects/{id}`
- `GET /api/admin/contact-messages`

## Security features

- Argon2 admin password hashing
- JWT bearer tokens with configurable expiry
- Login + contact + demo rate limiting (slowapi, IP-keyed)
- Strict Pydantic validation; `extra="forbid"` on sensitive schemas
- Generic error responses; structured server-side logging
- Honeypot spam field on the contact form
- Bleach-based sanitization for stored user text
- Magic-byte verification for image uploads (does not trust the extension)
- Security headers in both `next.config.mjs` and a FastAPI middleware: CSP, X-Content-Type-Options, X-Frame-Options/CSP `frame-ancestors`, Referrer-Policy, Permissions-Policy
- CORS restricted to `CORS_ORIGINS` (no wildcards)

## Switching to PostgreSQL

Set:

```env
DATABASE_URL=postgresql+psycopg2://portfolio:portfolio@localhost:5432/portfolio
```

Then start a local Postgres (Docker is the easiest):

```bash
docker run --name portfolio-pg -e POSTGRES_USER=portfolio -e POSTGRES_PASSWORD=portfolio -e POSTGRES_DB=portfolio -p 5432:5432 -d postgres:16
```

The startup hook will create tables and seed data automatically. For production, replace this with Alembic migrations (`alembic init`, `alembic revision --autogenerate -m "init"`, `alembic upgrade head`) — `alembic` is already in `requirements.txt`.

## Responsive tests

The layout is checked at 320, 375, 414, 768, 1024, 1440 and 1920px against every
page. Interaction regressions cover navigation, theme transitions, reduced
motion, search, and demo uploads. The backend is not required: portfolio data
is local and tests intercept write requests.

```powershell
cd frontend
npx playwright test
```

To use an installed Google Chrome instead of Playwright's bundled Chromium,
set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` before running the tests.

Each page is asserted to have no horizontal overflow, no text under 11px, and —
on touch viewports only — no tap target under 38px tall.

The overflow check walks every element's bounding box rather than reading
`document.scrollWidth`, because `<body>` sets `overflow-x: hidden`: a blown-out
layout gets *clipped* rather than made scrollable, so `scrollWidth` reports the
viewport width while text is actually cut off mid-word.

## Verifying links

Every project's GitHub and live-demo URL can be checked in one command while the
backend is running:

```powershell
cd backend
.\.venv\Scripts\python.exe scripts\check_links.py
```

It exits non-zero if anything is broken, so it works as a deploy gate. Sites that
block bots (LinkedIn, ResearchGate) are reported as `blocked`, not failures.

## Deploying (free tier)

Both halves ship as one Vercel project: the Next.js app plus the FastAPI
backend as a Python serverless function. The database is Neon Postgres.
Everything below fits in the free tiers.

### Layout

```
vercel.json              Services config -- builds frontend/ and backend/ as one
                         project; rewrites /api/* to the backend service, everything
                         else to the Next.js service
backend/requirements.txt plain pinned list -- the single source of truth (Vercel's
                         Python builder reads the service root's file and cannot
                         follow pip includes)
requirements.txt         -r backend/requirements.txt (keeps root installs working)
frontend/                Next.js app (service root)
backend/                 FastAPI source (service root, entrypoint app.main:app)
```

Vercel detects FastAPI from `backend/app/main.py` (top-level `app`) and Next.js
from `frontend/package.json`. The backend service receives the **original
request path** (`/api/projects`), and FastAPI's own `api_prefix` is `/api`, so
the paths line up — **do not strip the prefix** at either end.

### 1. Database (Neon)

Create a project at neon.tech and copy the **pooled** connection string. Then
create the schema and seed it once, using the **direct/unpooled** URL (DDL is
safer off the pooler):

```powershell
cd backend
$env:DATABASE_URL="<DATABASE_URL_UNPOOLED>"
.\.venv\Scripts\python.exe -c "from app.db.base import Base; from app.db.session import engine, SessionLocal; from app.db.seed import seed_all; Base.metadata.create_all(bind=engine); db=SessionLocal(); seed_all(db)"
```

### 2. Vercel

Import the GitHub repo. Leave the root directory as the repository root —
`vercel.json` handles the rest. Set these environment variables:

```env
APP_ENV=production
DATABASE_URL=<Neon pooled URL>
JWT_SECRET_KEY=<64+ random chars>
ADMIN_EMAIL=you@your-domain.com
ADMIN_INITIAL_PASSWORD=<12+ chars>
CORS_ORIGINS=https://<your-app>.vercel.app
RUN_STARTUP_MIGRATIONS=false
NEXT_PUBLIC_API_BASE_URL=https://<your-app>.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://<your-app>.vercel.app
```

Without `NEXT_PUBLIC_API_BASE_URL` the frontend falls back to its own origin
(`/api/*` still routes to the backend service), so the site keeps working —
but set it explicitly so the CSP and client-side calls are unambiguous.

Generate the secret with:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

`RUN_STARTUP_MIGRATIONS=false` matters on serverless: the lifespan hook runs on
every cold start, and re-running `create_all` + the seed each time is pure
latency once the database is populated. Set it to `true` for one deploy if you
ever need the schema rebuilt.

`NEXT_PUBLIC_*` variables are inlined at **build time** — after adding or
changing one, trigger a redeploy (Deployments → Redeploy) or the running site
keeps the previously baked value.

**The app refuses to start in production** with a placeholder secret, a JWT key
under 32 characters, an `@example.com` admin address, or a `*`/non-HTTPS CORS
origin. A misconfigured deploy fails loudly rather than running insecurely.

### Known limitation on serverless

Rate limiting (`slowapi`) keeps its counters **in memory**. Each serverless
invocation may land on a fresh instance, so the 5/minute contact limit is not
meaningfully enforced in production. Validation and the honeypot still work.
Fixing it properly needs shared storage — Upstash Redis has a free tier.

### Post-deploy checks

```bash
curl -s https://<your-app>.vercel.app/api/health/ready   # {"status":"ok","database":"up"}
curl -s https://<your-app>.vercel.app/api/projects | head -c 200
curl -o /dev/null -w "%{http_code}" https://<your-app>.vercel.app/projects/does-not-exist   # must be 404
curl -s https://<your-app>.vercel.app/robots.txt
```

A 200 on that middle command means a `loading.tsx` has been added above a route
that calls `notFound()`, which turns real 404s into soft 404s. See the note in
`frontend/app/demos/loading.tsx`.

## Production checklist

- [ ] `APP_ENV=production` set on the backend.
- [ ] `JWT_SECRET_KEY` and `ADMIN_INITIAL_PASSWORD` replaced with generated values.
- [ ] `CORS_ORIGINS` limited to the real HTTPS domain.
- [ ] `DATABASE_URL` pointed at PostgreSQL, not SQLite.
- [ ] `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_BASE_URL` set on the frontend host.
- [ ] `RUN_STARTUP_MIGRATIONS=false` once the database is seeded.
- [ ] `python scripts/check_links.py` passes.
- [ ] `/projects/does-not-exist` returns 404, not 200.
- [ ] Public résumé facts are current and `/resume` prints correctly without private CV files.
- [ ] `pip-audit` and `npm audit` run clean.
