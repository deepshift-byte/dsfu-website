# Down Syndrome Foundation Uganda website

Next.js 16 site with a built-in admin portal at `/admin`.

- Public site: home, about, programmes, stories, events, news, gallery, team, partners, get involved, donate, contact, and any extra pages. Every card opens a detail page.
- Admin: create, edit, delete and reorder slides, programmes, stories, events, news, photos, team, partners, journey milestones, numbers and pages. Edit the header menu, footer, announcement bar, homepage text, donation details and site details. Upload photos (resized to WebP automatically).
- Inbox: every website form (contact, volunteer, partner, donation pledge, newsletter) is saved, emailed to the team when SMTP is set up, and can be answered from the admin. Sent emails are logged.

## Run locally

```bash
cp .env.example .env          # set DATABASE_URL and a long random APP_SECRET
npm install
npx prisma migrate deploy     # creates the tables
ADMIN_EMAIL=you@example.org ADMIN_PASSWORD='a-long-password' npm run seed
npm run dev                   # http://localhost:3000 and /admin
```

## Deploy (Index Hosting, DirectAdmin + CloudLinux Node.js)

The site runs as a Node.js app with a MySQL/MariaDB database.

1. Build: `npm ci && npm run build`. Copy `.next/standalone/` plus `.next/static` (to `.next/static`) and `public/` into one folder, add `scripts/create-admin.mjs`, `node_modules/bcryptjs`, and `deploy/configure.sh` with SQL dumps in `setup/`.
2. On the server put that folder at `~/dsfu-app`.
3. DirectAdmin > Databases: create a database. Then in the Terminal: `cd ~/dsfu-app && bash setup/configure.sh` (asks for the database password, writes `.env`, loads content).
4. `node scripts/create-admin.mjs you@example.org "Your Name"` creates the admin login (asks for the password).
5. DirectAdmin > Setup Node.js App: Node 22, application root `dsfu-app`, startup file `server.js`, mode production.
6. Uploaded photos are kept in `~/dsfu-uploads`, outside the app folder, so they survive updates.
