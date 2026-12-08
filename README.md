# Festiva website (headless Next.js)

The public website for the Festiva event management app. It has **no database and no admin of its own**:
every text, photo, service, review and event is read from your Laravel 10 app (`/api/v1/site/...`) and
edited in the Laravel admin under **Website**. There are no prices anywhere.

Pages: Home, Services, Our events (+ one page per event with photo gallery and reviews), Reviews, Contact us.

## Run it on your computer

1. Make sure the Laravel side is installed and running (see `HEADLESS.md` in the backend pack), for example at `http://localhost:8000`.
2. In this folder:
   ```bash
   cp .env.example .env.local     # then edit the values
   npm install
   npm run dev                    # http://localhost:3000
   ```
3. `REVALIDATE_SECRET` must equal `SITE_REVALIDATE_SECRET` in Laravel's `.env`.

Works on Node 18.18 or newer (built with Next.js 15 and Tailwind 3, tested on Node 18.20). Check with `node -v`.

## How content updates

Next.js caches the API answers. When you save something in the Laravel admin, Laravel calls
`POST /api/revalidate` on this site with the shared secret, naming what changed (`services`, `events`, ...).
The affected pages refresh on the next visit. If that call is ever missed, pages still refresh by themselves after 1 hour.

## Folders

| Path | What it is |
|---|---|
| `app/` | Pages (`page.tsx`), layout, `api/revalidate`, sitemap, robots |
| `components/` | Header, Footer, cards, Gallery (lightbox), ContactForm |
| `lib/api.ts` | All calls to Laravel, with cache tags |
| `lib/types.ts` | Shape of the API data |
| `tailwind.config.ts`, `app/globals.css` | Colours and fonts; buttons and cards |
| `deploy/` | nginx config, systemd service, `deploy.sh` for the server |

Change the look: colours are in `tailwind.config.ts`. Change the words: Laravel admin, not code.

## Put it on the server (Amazon Linux, same server as Laravel)

Full order of steps is in `HEADLESS.md` section 9. Short version:

```bash
# once: Node (18.18+ works; 20 or 22 also fine) via nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc && nvm install 20

sudo mkdir -p /var/www/festiva-site && sudo chown ec2-user:ec2-user /var/www/festiva-site
# upload this folder there (without node_modules and .next), then:
cd /var/www/festiva-site
cp .env.example .env.production      # NEXT_PUBLIC_API_URL=https://api.your-domain.com etc.
bash deploy/deploy.sh

sudo cp deploy/festiva-site.service /etc/systemd/system/   # fix the node path inside first
sudo systemctl daemon-reload && sudo systemctl enable --now festiva-site
sudo cp deploy/nginx-site.conf /etc/nginx/conf.d/festiva-site.conf
sudo nginx -t && sudo systemctl reload nginx
```

`NEXT_PUBLIC_*` values are baked in at build time: after changing them, run `npm run build` again.
On a 1 GB server add swap before building (see `HEADLESS.md`).
