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

## Deploy

Works on any host that runs Node 20+ with a PostgreSQL database.

- **Vercel + Supabase (recommended):** create a Supabase project, copy its Postgres connection string into `DATABASE_URL`. Set `STORAGE_DRIVER=s3` and the `S3_*` variables from Supabase Storage (S3 access keys) so uploads survive redeploys.
- **VPS or Railway:** `npm run build && npm start`. Local uploads go to `UPLOAD_DIR` (default `./uploads`); keep that folder on a persistent disk.

Email is configured inside the admin under Settings, Email (SMTP). The password is stored encrypted with `APP_SECRET`, so keep that value the same across deploys.
