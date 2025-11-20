# TinyLink

TinyLink is a simple URL shortener built with Next.js (App Router) and PostgreSQL.

## Features

- Shorten long URLs with optional custom code (6–8 alphanumeric characters)
- Redirect `/:code` to the original URL (302)
- Track total click count and last clicked time
- Dashboard to list, create and delete links
- Stats page for each link at `/code/:code`
- Healthcheck endpoint at `/api/healthz`

## Tech stack

- Next.js 14 (App Router, TypeScript)
- React 18
- PostgreSQL (e.g. Neon)
- `pg` Node client

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Create a PostgreSQL database (e.g. Neon) and run:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(8) UNIQUE NOT NULL,
  target_url TEXT NOT NULL,
  click_count INT NOT NULL DEFAULT 0,
  last_clicked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

3. Create `.env.local` based on `.env.example`:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DBNAME?sslmode=require
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. Run the dev server:

```bash
npm run dev
```

Visit <http://localhost:3000>

- Dashboard: `/`
- Healthcheck: `/api/healthz`
- Link redirect: `/:code`
- Link stats: `/code/:code`
