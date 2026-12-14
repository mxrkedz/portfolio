# Portfolio

The portfolio of John Mark Pabelico, built with Next.js, Tailwind CSS and
Vercel Blob.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

The site runs without any values. The contact form, event photos and admin
area need them.

| Variable | Used for |
| --- | --- |
| `GMAIL_USER` | Address that sends and receives contact messages |
| `GMAIL_PASS` | Gmail app password for that address |
| `BLOB_READ_WRITE_TOKEN` | Storing events and photos in Vercel Blob |
| `ADMIN_PASSWORD` | Signing in at `/admin` |
| `ADMIN_SESSION_SECRET` | Signing the admin session cookie (long random text) |

## Where things are

| Path | Contents |
| --- | --- |
| `app/` | Pages, API routes and the admin area |
| `components/` | Home page sections, layout and UI controls |
| `components/Projects.tsx` | The project list |
| `lib/` | Events storage, admin sign-in, social links |
| `public/resume.pdf` | The downloadable resume |

Events are added at `/admin`. An event appears on the home page once it has a
photo.

## Deploy

Pushing to `main` deploys to Vercel. Set the variables above in the Vercel
project, then redeploy after changing any of them.
