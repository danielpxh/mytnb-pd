# MyTNB-PD (Personalized Dashboard for myTNB)

MyTNB-PD is an unofficial Personalized Dashboard for reviewing electricity usage, bills and account status from your myTNB account. It is not made by, endorsed by or affiliated with Tenaga Nasional Berhad (TNB). "TNB" and "myTNB" are trademarks of TNB.

Licensed under the [MIT License](./LICENSE).

## Features

- **Overview:** latest bill, bill status, last 30 days of usage and cost, and charts.
- **Usage:** daily kWh and cost for Smart Meter (SMR) accounts.
- **Bills:** monthly bill history in calendar order, with status and year filters, plus export to CSV, Excel, Word and PDF.
- **Notifications:** a bell for overdue and due-soon unpaid bills and the latest bill. Optional desktop alerts; the panel can be dragged.
- **Settings:** account discovery and sync, meter status checks, session length, and profile details.
- **Help & FAQ:** answers to common questions, at `/faq`.
- **Contact:** a form at `/contact` that emails your message through SMTP.
- **Legal:** Terms, Privacy Policy and Cookie Notice at `/terms`, `/privacy` and `/cookies`. These are drafts and need review before public use.
- **Dark and light themes**, and a layout that works on phones.

Release history for users is in [CHANGELOG-USER.md](./CHANGELOG-USER.md).

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 15 (App Router) + TypeScript, Tailwind CSS |
| Data fetching | TanStack Query v5, TanStack Table v8 |
| Charts | Recharts |
| Backend | FastAPI + python-mytnb |
| Database | SQLite (SQLModel + aiosqlite) |
| Scheduler | APScheduler (re-syncs every `POLL_INTERVAL_HOURS` while a session is active) |

## Important: a Malaysian IP address is required

myTNB only accepts sign-in from Malaysian IP addresses. The backend signs in to myTNB from wherever it runs, so the app must run on a computer or server in Malaysia. A server in another country will show "myTNB sign-in is only available from a Malaysian IP address".

## Run locally (without Docker)

You need Python 3.12 and Node.js 22.

**1. Backend**
```powershell
cd backend
Copy-Item .env.example .env
py -3 -m pip install -r requirements.txt
py -3 -m uvicorn app.main:app --reload --port 8000
```

**2. Frontend** (in a second window)
```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 and sign in with your myTNB email and password. API docs are at http://localhost:8000/docs.

Sessions last 1, 6, 12 or 24 hours, chosen at sign-in or in Settings. Your password is kept in backend memory only, never written to the database or browser storage.

## Run at home and share with a tunnel

To run the app on a Malaysian home computer and reach it from outside, see [deploy/home/RUNBOOK.md](./deploy/home/RUNBOOK.md). In short, [deploy/home/run-all.ps1](./deploy/home/run-all.ps1) starts the backend, the frontend and a Cloudflare Tunnel, each in its own window. Without a named tunnel, the script uses a temporary `trycloudflare.com` address that changes each time.

The tunnel only makes outbound connections, so your home IP and router ports are not exposed.

## Configuration

`backend/.env` (copy from `backend/.env.example`):

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | SQLite database location (default `./mytnb.db`) |
| `POLL_INTERVAL_HOURS` | Automatic sync interval, 1 to 24 |
| `CORS_ORIGINS` | Allowed origins for the API |
| `API_SECRET_KEY` | Secret used by the app |
| `CONTACT_TO_EMAIL` | Where contact-form messages are sent |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM` | Mail server for the contact form. Leave `SMTP_HOST` empty and the form reports it is not set up yet |
| `MYTNB_USERNAME`, `MYTNB_PASSWORD` | Optional, for scheduled syncing of one profile without browser sign-in |

Keep `.env` files private. They are ignored by git.

## Docker and deployment

- `docker-compose.yml` runs the backend and frontend locally, bound to localhost.
- `.github/workflows/ci-cd.yml` runs the backend tests and the frontend build on pull requests and pushes to `main`.
- `.github/workflows/docker-publish.yml` builds the backend and frontend images and publishes them to GitHub Container Registry (`ghcr.io`) on pushes to `main`.
- `deploy/` holds the production compose file, a Caddy config for automatic HTTPS, and example env files. See [deploy/README.md](./deploy/README.md).

Do not expose the HTTP ports directly to the internet. Put the app behind HTTPS.

## Tests and checks

```powershell
cd backend
py -3 -m unittest discover -s tests

cd ..\frontend
npm run type-check
npm run build
```

Backend tests use mocked myTNB responses and a local SQLite database.

## Data notes

- Daily kWh and cost come from the Smart Meter daily usage data. Standard-meter accounts show monthly bills only.
- Standard-meter bills do not include kWh, so the dashboard shows "Not provided" rather than zero.
- "Unknown" payment status means myTNB did not provide a matching payment record. It does not mean unpaid.
- Chart edits are for the current view only and are not saved.
- Theme choice and the optional remembered email are stored in the browser. The password is never stored.

## License and disclaimer

MyTNB-PD is an independent, unofficial project. It is not sponsored, endorsed or affiliated with Tenaga Nasional Berhad. Use it at your own risk, and confirm any amount or payment on the official myTNB channels.
