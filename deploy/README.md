# Deploying MyTNB-PD

Requirements: a Linux server in Malaysia (myTNB only accepts Malaysian IPs), Docker with the Compose plugin, a domain pointing at the server's public IP, and ports 80 and 443 open.

1. Wait for the **Build and publish images** workflow to go green on GitHub.
2. Make the two packages (`mytnb-pd-backend`, `mytnb-pd-frontend`) public on GitHub, or log the server in with `docker login ghcr.io`.
3. Copy this `deploy/` folder to the server.
4. `cp .env.deploy.example .env` and set `IMAGE_OWNER` and `DOMAIN`.
5. `cp backend.env.example backend.env` and fill in the secret key and SMTP details.
6. `mkdir -p data`
7. `docker compose -f docker-compose.prod.yml pull`
8. `docker compose -f docker-compose.prod.yml up -d`
9. Open `https://<your domain>`. Caddy fetches the certificate on the first request.

Update later with steps 7 and 8 again after a new workflow run.
