# HRMS — internal HR tool

A phase-1 foundation for an internal HR system: employee records, departments,
designations, and role-based auth. Built as a single-company tool (no
multi-tenancy) to keep things simple and fast to run.

## Stack

- **API**: NestJS + Prisma + PostgreSQL, JWT auth (access + refresh tokens)
- **Web**: Next.js (App Router) + Tailwind CSS
- **Monorepo**: npm workspaces + Turborepo
- **Local infra**: Docker Compose (Postgres, Redis, Mailpit)

## Project structure

```
hrms/
├── apps/
│   ├── api/          NestJS backend
│   └── web/           Next.js frontend
├── packages/
│   ├── database/     Prisma schema + client
│   └── types/         Shared TypeScript types
└── docker-compose.yml
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Start local infrastructure

```bash
docker compose up -d
```

This starts Postgres on `5432`, Redis on `6379`, and Mailpit (a local email
catcher) on `8025`.

### 3. Configure environment variables

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.local.example apps/web/.env.local
```

The defaults match the Docker Compose Postgres credentials, so you shouldn't
need to change anything to run locally. Change the JWT secrets before any
real deployment.

### 4. Set up the database

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

The seed script creates:
- One `Company` record
- An `Engineering` department with a `Software Engineer` designation
- An admin user: **admin@company.com** / **Admin@123**

### 5. Run the app

```bash
npm run dev
```

- API: http://localhost:4000/api
- Web: http://localhost:3000

Log in with the seeded admin account. From there you can add departments and
employees.

## What's built (Phase 1)

- [x] Monorepo scaffold (Turborepo + npm workspaces)
- [x] Docker Compose for local dev
- [x] Prisma schema: Company, User/Role, Department, Designation, Employee
- [x] JWT auth (login, refresh, logout) with bcrypt password hashing
- [x] Role-based guards (ADMIN / HR / MANAGER / EMPLOYEE)
- [x] Employee CRUD API + UI (list, add)
- [x] Department CRUD API + UI (list, add)
- [x] Dashboard with live stats

## What's next (Phase 2+)

Suggested build order, each phase adds Prisma models + a Nest module +
matching UI pages, following the same pattern as `employees/`:

1. **Attendance** — check-in/out, daily logs, regularization requests
2. **Leave** — leave types, balances, apply/approve workflow, holiday calendar
3. **Payroll** — salary structures, monthly payroll runs, payslips
4. **Performance** — goals, review cycles
5. **Expenses & assets**
6. **Reports/analytics**

## Notes on scope

This intentionally leaves out things that only matter if you're selling this
to other companies: multi-tenancy, billing/subscriptions, Kubernetes,
Terraform, and a public SDK. If that ever becomes a goal, the cleanest path
is adding a `Tenant` model above `Company` and scoping every query by it —
better to add that once you actually need it than to carry the complexity
now.
