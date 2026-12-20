# AyodhyaPro

AyodhyaPro is a full-stack travel and tourism information platform for Ayodhya. It brings together hotels, restaurants, nearby attractions, search, reviews, user questions, and editorial content.

## Live website screenshots

Original screenshots of the deployed AyodhyaPro mobile website, showing the `ayodhyapro.com` domain in the browser address bar.

| Homepage and travel categories | Event calendar | Nearby attractions |
|:---:|:---:|:---:|
| <img src="docs/screenshots/mobile-homepage.webp" alt="AyodhyaPro homepage with search, travel services, and editorial content" width="220"> | <img src="docs/screenshots/mobile-event-calendar.webp" alt="AyodhyaPro event calendar displaying December 2024 and an event card" width="220"> | <img src="docs/screenshots/mobile-nearby-attractions.webp" alt="AyodhyaPro nearby attractions showing Saryu Ghat and Ram Ki Paidi" width="220"> |

[View the original mobile screenshots](docs/screenshots/README.md).

## Live deployment and user traction

AyodhyaPro was previously deployed as a live tourism platform. Historical Microsoft Clarity dashboard captures from February and March 2025 document actual site usage.

| Metric | 45-day window (March 17, 2025) | 3-day window (February 6, 2025) |
|---|---:|---:|
| Unique users | **2,687** | **1,224** |
| Sessions | 3,868 | 1,526 |
| Average pages per session | 4.36 | 4.59 |
| Average scroll depth | 82.29% | 81.25% |
| Average active time | 1.4 min | 1.5 min |

![Microsoft Clarity — 2,687 unique users and 3,868 sessions over a 45-day window](docs/analytics/clarity-2025-03-17-234451.webp)

![Microsoft Clarity — 1,224 unique users and 1,526 sessions over a three-day window](docs/analytics/clarity-2025-02-06-220435.webp)

[View all five original analytics screenshots and the capture log](docs/analytics/README.md).

These are historical measurements, not current traffic or a verified one-day visitor count. The reporting periods differ and should not be added together.

## Architecture

- `client/`: Next.js App Router, React, TypeScript, Tailwind CSS, Material UI and Axios.
- `server/`: Node.js, Express REST API, Prisma ORM and PostgreSQL.
- Integrations: Google OAuth, JWT-based sessions, email verification codes, Nodemailer/ZeptoMail and Ghost CMS.

## Features

- Search hotels, restaurants, and attractions.
- Browse listing detail pages with maps, images and reviews.
- Sign in using Google or email verification codes.
- Ask questions in the forum and receive administrator answers.
- Browse articles, FAQs, and events delivered by Ghost CMS.
- View flight and taxi information pages.

## Local setup

Install a Node.js version supported by the project's dependencies, PostgreSQL and Yarn Classic. The supplied archives contain older dependencies and the frontend's multiple lockfiles are not synchronized. Reconcile the lockfiles and review dependency security before deploying or using this setup as a production build.

### Backend

```sh
cd server
cp .env.example .env
yarn install
npx prisma generate
npx prisma migrate deploy
yarn start
```

Fill the local environment file with your own database connection, JWT signing secret and integration configuration. Use a local database, not a live production database. The server defaults to port 8090. Ghost CMS, email and Google OAuth require separate provider configuration.

### Frontend

```sh
cd client
cp .env.example .env.local
yarn install
yarn dev
```

Open http://localhost:3000.

## Secret management

- Copy the example files to local `.env` / `.env.local` files. Example files intentionally leave secret values empty; never put real credentials in them.
- Keep database URLs, JWT secrets, SMTP login details and Ghost API keys in server-only environment variables or your hosting provider's secret store. Do not commit real environment files, private keys, credential JSON files or database backups.
- Generate a unique JWT signing secret locally (for example, `openssl rand -hex 32`), then place it only in the server's local environment or deployment secret store.
- Variables beginning with `NEXT_PUBLIC_` are exposed to the browser. Use them only for public configuration such as the API base URL and OAuth client ID; never place an OAuth client secret, private API key or password in them.
- Rotate previously embedded credentials at the provider and revoke the old values. Removing a credential from source alone is not revocation.
- Keep repository access private until security review, dependency updates and publication rights have been confirmed.

## REST API

The Express application mounts these route groups under `/api/v1`:

| API group | Function |
|---|---|
| `auth` | Google login, email verification and session validation |
| `restaurants` | Restaurant listing and detail data |
| `nearby` | Nearby attraction listing and details |
| `hotel` | Hotel listing and details |
| `review` | Reviews and ratings |
| `questions` | User questions and administrator responses |
| `ghost` | CMS articles, FAQs and events |
| `mastersearch` | Search across listings |

## Database

The Prisma schema defines User, Question, Restaurant, Review, NearbyPlace and Hotel. The migration history is included. No production data export or real environment configuration is included.

## Project status

This repository is a source snapshot, not a production-ready release. See [review notes](REVIEW.md) for known limitations. The email integration was changed to use environment variables rather than embedded credentials and environment loading was moved before route imports. No real deployment, dependency installation, full build or end-to-end test has been performed on this copy.

Confirm publication rights for code and media, and resolve the security review items before any public deployment.
