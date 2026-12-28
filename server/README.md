# Green Heaven Service Server

The backend is independent from `../client/`. It provides public quotation
submission APIs and protected administrator APIs using Express, MySQL,
Sequelize, HTTP-only cookies, and Nodemailer.

## Requirements

- Node.js 20 or newer
- MySQL 8 or compatible
- SMTP provider for optional email notifications

## Setup

```sh
cd server
npm install
cp .env.example .env
```

Create the MySQL database, set `.env`, then run migrations:

```sh
npm run migrate
```

Create the initial super administrator once:

```sh
set ADMIN_NAME=Administrator
set ADMIN_EMAIL=admin@example.com
set ADMIN_PASSWORD=ReplaceWithStrongPassword
npm run seed:admin
```

On PowerShell, set variables with `$env:ADMIN_PASSWORD = "..."`, or place
them in `.env`. In production, use the platform's secret manager instead
of a committed environment file.

Start the API:

```sh
npm run dev
# or
npm start
```

## API Routes

- `GET /api/health`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/refresh`
- `GET /api/v1/auth/me`
- `POST /api/v1/quotations`
- `GET /api/v1/quotations/:reference?email=customer@example.com`
- `GET /api/v1/admin/quotations`
- `GET /api/v1/admin/quotations/:id`
- `PATCH /api/v1/admin/quotations/:id/status`
- `POST /api/v1/admin/quotations/:id/notes`
- `GET /api/v1/admin/quotations/:id/activity`
- `GET /api/v1/admin/quotations/:id/attachments/:attachmentId`
- `GET /api/v1/admin/dashboard/overview`
- `GET /api/v1/admin/dashboard/statistics`
- `GET /api/v1/admin/dashboard/recent-quotations`
- `GET /api/v1/admin/dashboard/category-statistics`

## Quotation Submission

Send `multipart/form-data` with these fields:

- `customerName`
- `companyName` (optional)
- `email` (at least email or phone)
- `phone` (at least email or phone)
- `serviceCategory`
- `serviceLocation`
- `subject` (optional; a default is generated)
- `message`
- `attachments` (optional, up to five files)

A successful submission is stored before email delivery is attempted.
Email failures are logged and do not roll back the quotation.

## Security

- HTTP-only access and refresh cookies
- Password hashing with bcrypt
- Login and public-submission rate limits
- Restricted CORS origins
- Helmet security headers
- Sequelize parameterized queries
- Server-side validation
- Allowlisted upload MIME types and size limits
- Authenticated attachment downloads
- No public administrator registration endpoint

## Scripts

- `npm run dev` - development server with Nodemon
- `npm start` - production server
- `npm run migrate` - apply Sequelize migrations
- `npm run migrate:undo` - undo the latest migration
- `npm run seed:admin` - create the initial super administrator
- `npm test` - run server tests

## Separate Admin Dashboard

The dashboard is in `../admin/`. Start it after the backend is running:

```sh
cd ../admin
npm install
npm run dev
```

The dashboard development server runs at `http://localhost:5174` and proxies
`/api` requests to `http://localhost:5000`. Add `http://localhost:5174` to
`CORS_ORIGIN` in the server `.env` before using authentication.

The public Vite app runs at `http://localhost:5173` and also proxies `/api`
to the backend. In production, set the public frontend build variable
`VITE_API_URL` to the backend origin when it is hosted separately, and set
the server `CORS_ORIGIN` to the exact public website origin.
