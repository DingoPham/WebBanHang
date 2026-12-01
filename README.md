# Dingo Pham V4
Node 22+, Express, PostgreSQL. One web service serves public/ and API. Admin: /admin. No payment or order submission yet.

## Safe migration
Create a new branch `v4` from main; copy all files including .gitignore and .env.example. Do not remove .git. Keep existing static site on main until new web service is tested. New service uses branch v4, root directory blank, build `npm install`, start `npm start`, health check `/health`. Create PostgreSQL in same Render region; set DATABASE_URL to Internal Database URL, ADMIN_EMAIL to your email, ADMIN_PASSWORD to a unique random password >=16 characters, NODE_ENV=production, PUBLIC_ORIGIN=https://dingopham.io.vn. Render external URL is automatically allowed for testing. Never commit secrets. After successful testing, transfer custom domains from old static site to new web service and update www CNAME to new service hostname; verify TLS. Keep old static site for rollback. Free Render PostgreSQL expires after 30 days: use durable paid database for real data and arrange backups.

## Local
Install PostgreSQL, create a database and user, copy .env.example to .env and fill values. Run npm install then `node --env-file=.env server.js`. Open http://localhost:3000/admin. Use that same origin, not 127.0.0.1. Initial six V3 sample products seeded once; custom V3 browser drafts are not imported. If you customized catalog.js, migrate its contents into seed.json before first startup. Images up to 1 MB are stored inline in DB, or use HTTPS image URLs. No dedicated image storage yet.

## QA before transferring domain
GET /health returns ok; GET /api/products returns catalog; anonymous POST/PUT/DELETE rejected; wrong login rejected; valid login works; add/edit/delete a test product; reload storefront in another browser; restart service and confirm persistence; logout then verify writes rejected; test cart and old IDs. Contact and checkout remain local text generation only. Test mobile layouts. Keep DB credentials secret and configure backup before production. npm syntax check passed; dependencies and live DB/browser tests not run in build environment (registry unavailable).
