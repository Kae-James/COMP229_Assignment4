# Kaelyn James – Full Stack Portfolio (COMP229 Assignment 4)

**Live site:** https://<your-app>.onrender.com   ← replace after deploying

React (Vite) frontend + Node/Express + MongoDB backend with JWT authentication and user roles.

## Run locally
```bash
npm run install-all        # installs server + client packages
cd client && npm run dev   # Vite on http://localhost:5173 + API on http://localhost:3000
```
Vite forwards `/api` and `/auth` calls to the backend (see `client/vite.config.js`).

## Testing
| What | Command (from the project root) | Notes |
|---|---|---|
| Unit tests (Vitest + React Testing Library) | `npm test` | 25 tests in `client/src/test` |
| E2E tests, interactive (Cypress) | `npm run cy:open` | start the app first with `cd client && npm run dev` |
| E2E tests, headless + video | `npm run cy:run` | videos saved in `client/cypress/videos` |
| AI E2E test (`cy.prompt`) | `cd client && npm run cy:ai` | needs a free Cypress Cloud login and Chrome |

To run the Cypress tests against the live site:
`cd client && npx cypress run --config baseUrl=https://<your-app>.onrender.com`

## Performance optimizations
* Images resized to the size they are shown at and converted to WebP (page weight about 760 KB → about 90 KB).
* Vendor libraries split into their own long-cached file; Sign In, Sign Up and Messages pages are code-split.
* Placeholder cards while data loads (no layout shift); `width`/`height` and `loading="lazy"` on images.
* Express: gzip compression, one-year caching for hashed assets, `no-cache` for `index.html`.
* Accessibility and SEO fixes: colour contrast, meta description, `robots.txt`.

## Deployment (Render) and CI/CD
* `render.yaml` describes the web service: Render runs `npm install && npm run build`, then `npm start`.
  Express serves the API and the built React app from one URL.
* Set `MONGODB_URI` (MongoDB Atlas) in the Render dashboard. In Atlas → Network Access, allow `0.0.0.0/0`.
* **CI:** `.github/workflows/ci.yml` runs the unit tests, the production build and the Cypress tests on every push and pull request to `main`.
* **CD:** Render redeploys automatically whenever `main` changes.

## Accounts
| Role  | Email               | Password    |
|-------|---------------------|-------------|
| Admin | admin@portfolio.com | Admin@12345 |
| User  | created on the Sign Up page | chosen on sign up |

The Admin account is created in MongoDB on server start (`server/helpers/seed.js`, values in `config/config.js`).
Sign up always creates role `user`.

## Roles
* **User / visitor** – view Projects and Education, send a Contact message.
* **Admin** – full CRUD on Projects, Qualifications (Education) and Contact messages (Messages page), list users.

## API
| Method | URL | Access |
|---|---|---|
| POST | /auth/signin | public |
| GET | /auth/signout | public |
| POST | /api/users | public (sign up) |
| GET / DELETE | /api/users | admin |
| GET / PUT / DELETE | /api/users/:userId | owner or admin |
| GET | /api/projects, /api/projects/:id | public |
| POST / PUT / DELETE | /api/projects[/:id] | admin |
| GET | /api/qualifications, /api/qualifications/:id | public |
| POST / PUT / DELETE | /api/qualifications[/:id] | admin |
| POST | /api/contacts | public (Contact form) |
| GET / PUT / DELETE | /api/contacts[/:id] | admin |
