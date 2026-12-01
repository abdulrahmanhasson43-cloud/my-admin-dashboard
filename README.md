# Naguib Sawiris portfolio

Next.js 15 (site) + NestJS 10 (API) + PostgreSQL. Content is based on public facts about Naguib Sawiris's ventures (see `docs/SOURCES.md`). Visuals are generated until you add photos.

```
apps/web   Next.js, TypeScript, GSAP + Lenis, plain CSS with design tokens
apps/api   NestJS, TypeORM, PostgreSQL, JWT admin, validation, rate limits
docs/      design study + original Tailwind theme
```

## Run it
```bash
npm install
docker compose up -d                        # PostgreSQL
cp apps/api/.env.example apps/api/.env       # set JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
cp apps/web/.env.example apps/web/.env.local
npm run dev:api                             # http://localhost:4000/api (seeds 8 sample projects on first run)
npm run dev:web                             # http://localhost:3000
```
If the API is down the site still renders, using the sample projects in `apps/web/lib/placeholder.ts`.

## API
| Method | Path | Access |
|---|---|---|
| GET | `/api/projects`, `/api/projects/:slug` | public |
| POST | `/api/contact` (5 per minute) | public |
| POST | `/api/auth/login` | public, returns a JWT |
| POST / PATCH / DELETE | `/api/projects`, `/api/projects/:id` | admin |
| GET | `/api/contact` | admin |

Add a project:
```bash
TOKEN=$(curl -s localhost:4000/api/auth/login -H 'content-type: application/json' \
  -d '{"email":"admin@example.com","password":"change-me"}' | jq -r .accessToken)
curl localhost:4000/api/projects -H "authorization: Bearer $TOKEN" -H 'content-type: application/json' -d '{
  "slug":"new-project","title":"New project","category":"Residential","year":"2025",
  "location":"Cairo, Egypt","role":"Architecture","area":"900 m²","summary":"One sentence.",
  "description":"Paragraph one.\n\nParagraph two.","palette":["#ff4b1f","#7a1fa2","#f3d9c4","#1b1b1b"],
  "coverUrl":"https://example.com/cover.jpg","gallery":["https://example.com/1.jpg"]}'
```
Without `coverUrl` / `gallery` a project shows generated artwork.

## Add photos
Put licensed images in `apps/web/public/images/` (file names in the README there). They are used automatically.

## Change the content
- Email and socials: `apps/web/lib/site.ts`
- Timeline, numbers, marquee: `apps/web/lib/content.ts`
- Hero and about copy: `components/Hero.tsx`, `components/About.tsx`
- Ventures: through the API above. If the database already holds older projects, start the API once with `RESEED=true` to replace them with the bundled ones, then remove the variable.

## Deploy
- **Web:** import the repo into Vercel as it is. `vercel.json` at the repo root already sets Next.js, the build command and the output folder, so no project settings need changing. Add env `NEXT_PUBLIC_API_URL=https://<api-host>/api` once the API is online.
- **API:** Railway or Render, root `apps/api`, build `npm run build`, start `npm start`. Env from `.env.example`, `NODE_ENV=production`, `DATABASE_SSL=true` if the host needs it, `WEB_ORIGIN=https://<your-site>`
- **Before production:** `synchronize` is on outside production only, so add TypeORM migrations first. Add an email notification for new contact messages.

## Not built yet
Admin screen (the API is ready), image uploads, contact email notification, tests.
