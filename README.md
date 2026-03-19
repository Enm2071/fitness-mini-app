# Fitness Mini App

A full-stack fitness member management mini app in a single monorepo.

## Stack
- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Validation: Zod
- Testing: Node test runner + Supertest
- Local DB runtime: Docker Compose

## Project Structure
- `apps/api` — Express API, Prisma schema, migrations, seed, tests
- `apps/web` — React/Vite frontend
- `packages/shared` — reserved shared workspace package
- `docs/solution-diagram.mmd` — solution diagram
- `docs/tech-spec.md` — technical specification

## Prerequisites
- Node.js 20+
- npm 10+
- Docker Desktop or Docker Engine with Compose

## Environment Variables
### `apps/api/.env`
```bash
PORT=3001
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fitness_app?schema=public"
```

### `apps/web/.env` (optional)
```bash
VITE_API_URL="http://localhost:3001"
```

## Local Run Steps
### 1) Install dependencies
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm install
```

### 2) Start PostgreSQL with Docker Compose
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run db:up
```

### 3) Run Prisma generate
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run db:generate -w apps/api
```

### 4) Apply migrations
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run db:migrate
```

### 5) Seed plans
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run db:seed
```

### 6) Start the backend
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run dev -w apps/api
```

API base URL: `http://localhost:3001`

### 7) Start the frontend
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run dev -w apps/web
```

Frontend URL: the Vite URL shown in the terminal, typically `http://localhost:5173`

### 8) Or run both app processes together
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run dev
```

## Build
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run build -w apps/api
npm run build -w apps/web
```

## Test
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app/apps/api
npm test
```

This test covers the core business rule that a member cannot be assigned a second active membership.

## Seed Data
The seed inserts two active plans:
- `Standard Monthly`
- `Performance Annual`

## Implemented Workflows
- Create a member
- Search/list members by partial name or email query
- View member summary
- Assign a membership plan with a start date
- Cancel a membership with an effective date
- Record a check-in only when a membership is active
- Show active plan, latest check-in, and 30-day check-in count

## API Endpoints
- `GET /health`
- `POST /members`
- `GET /members?q=`
- `GET /members/:memberId`
- `GET /plans`
- `POST /members/:memberId/memberships`
- `POST /memberships/:membershipId/cancel`
- `POST /members/:memberId/check-ins`

## Assumptions
- A cancellation sets `endDate` equal to `cancellationEffectiveDate`.
- Plans are managed through seed data, not an admin UI.
- Member summary focuses on current membership state plus recent check-in metrics.

## Tradeoffs
- `GET /members` returns a simple array without pagination for speed and simplicity.
- Styling is intentionally minimal and uses the provided component structure.
- Docker Compose runs only PostgreSQL because that is the minimum local-development requirement.
- The API uses PostgreSQL advisory locks plus a DB exclusion constraint for safe membership assignment concurrency.

## Shutdown
```bash
cd /Users/ernestonunez/Desktop/Repos/fitness-mini-app
npm run db:down
```
