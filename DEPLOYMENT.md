# Deploying on Hostinger VPS

This app is a **Node.js server** (not static HTML). It needs `next build` + `next start`, and the reverse proxy must forward **all** routes to Node.

## 1. Build and run on the VPS

```bash
cd /path/to/park-pro-plumbing
npm ci
npm run build
```

Copy `.env` to the server (same folder as the app). Required variables:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `RECIPIENT_EMAIL`

Run in production:

```bash
export NODE_ENV=production
export PORT=3003
npm run start
```

Use **PM2** or systemd so the process restarts after reboot.

## 2. Nginx reverse proxy (important)

If nginx only serves static files, the contact form will **reload the page** and `/api/contact` will not work.

Proxy **everything** to Next.js:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3003;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Do **not** block paths starting with `__` (e.g. old `__nextjs_font` routes). The app now loads fonts from Google Fonts CDN instead.

## 3. Firewall

Open the port nginx uses (80/443). You do not need to expose `3003` publicly if nginx proxies to `127.0.0.1:3003`.

## 4. Verify after deploy

```bash
curl -I http://127.0.0.1:3003/api/contact
# Expect 405 Method Not Allowed (GET) — route exists

curl -X POST http://127.0.0.1:3003/api/contact \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","email":"a@b.com","phone":"+12125550100","message":"Hello world test","privacyAccepted":true}'
```

Check PM2/logs if email fails: `[contact] Failed to send email`.

## 5. Contact form behavior

- With JavaScript: submits via `fetch` to `/api/contact` (no full page reload).
- Without JavaScript: submits via server action (redirect back to `/contact?success=1`).

Both paths use the same SMTP settings from `.env`.
