# Runbook: running MyTNB-PD from home

Use this to start, check and stop the site on your own computer. Nothing here needs Docker.

## Decisions so far

- myTNB only accepts Malaysian IP addresses, so the app has to run on a computer in Malaysia.
- Oracle Cloud, Singapore and other free hosts are not used.
- Home IP must stay private. DuckDNS and port forwarding are **not** used, because they publish the home IP and open the router.
- Public access goes through **Cloudflare Tunnel**. Your computer connects outward, so no ports are opened and the IP stays hidden.
- Current address (temporary, changes each time the tunnel restarts): `https://thomson-veterans-laden-tion.trycloudflare.com`
- A fixed address needs a domain (about US$1–12 a year, first year). Vercel alone doesn't fix the backend address.
- Before sharing with other people, get the Terms and Privacy drafts reviewed by a Malaysian lawyer.

## Start (three windows)

**1. Backend** (PowerShell, from `backend`):
```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
Leave it running. It needs `backend\.env` filled in.

**2. Frontend** (Git Bash, from `frontend`). Build once after code changes:
```bash
cd "/d/Projects 2026/MyTNB/frontend"
npm run build
TRUST_PROXY_HEADERS=true npx next start -H 127.0.0.1 -p 3000
```
In PowerShell use instead: `$env:TRUST_PROXY_HEADERS="true"; npx next start -H 127.0.0.1 -p 3000`

If `npx` asks to install `next@16...`, answer **n**. The project uses Next 15.5.29, and that prompt means you're in the wrong folder.

**3. Tunnel** (PowerShell):
```powershell
& "C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:3000
```
Copy the `https://….trycloudflare.com` line from the output. It changes each time.

## Check

- Local: http://localhost:3000
- Public: the trycloudflare address, opened on mobile data
- Backend health: http://127.0.0.1:8000/health should show `{"status":"ok"}`

## Stop

Press Ctrl+C in each window.

## Problems seen so far

- `cloudflared: command not found`: open a new terminal after installing, or use the full path above.
- `npm error ENOENT package.json`: you ran npm in the project root. Go to `frontend` first.
- `$env:…` in Git Bash: that's PowerShell syntax. Use `VAR=value command` in Git Bash.

## Later, when you want it permanent

1. Buy a domain and add it to Cloudflare.
2. Create a named tunnel (`cloudflared tunnel login`, `create`, `route dns`).
3. Install the tunnel as a Windows service so it restarts with the computer.
4. Keep the backend and frontend running, or use `deploy\home\run-all.ps1`.

Scripts: `deploy\home\run-all.ps1` (Docker-free start: backend, frontend, tunnel).
