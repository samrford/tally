# Tally

End-to-end encrypted personal finance / budgeting app.

## Stack

- **Frontend**: Vite + React + TypeScript, Tailwind + shadcn/ui, TanStack Router
- **Backend**: Go (`net/http`) + PostgreSQL, Goose for migrations
- **Auth**: Supabase (auth-only — app data lives in our own Postgres, encrypted client-side)
- **Hosting**: Fly.io · **Local dev**: Tilt

## Run locally

```bash
tilt up
```

Ports: frontend `:3001`, backend `:8081`, Postgres `:5433`.

To test without signing in to Supabase, set `DEV_AUTH_USER_ID` in `backend/.env` and `VITE_DEV_AUTH=true` in `frontend/.env` (see the `.env.example` files). Every request then runs as one local user.
