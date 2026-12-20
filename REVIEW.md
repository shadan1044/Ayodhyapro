# Source review and pre-deployment checklist

This is a static review of the supplied February 2025 source snapshots. It is not a complete security audit.

## Changes made for repository preparation

- Removed embedded SMTP login details from the transport configuration and made SMTP settings, sender and notification recipient configurable.
- Added example environment files with placeholders and updated ignore rules.
- Loaded dotenv before other server imports because some imported modules read configuration at initialization.
- Added project documentation. Original ZIPs were not changed.

## Must address before live deployment

- Revoke/rotate the original SMTP credential; never reuse it. Search any existing Git history for the credential and take appropriate remediation steps if it was committed elsewhere.
- Enforce authentication and ownership/role checks on server-side write and private forum endpoints. Do not rely on request-provided user IDs or names to establish identity.
- Restrict bulk listing uploads to authorized administrators.
- Add rate limiting and abuse prevention to email verification and login flows; avoid returning unnecessary sensitive user information.
- Restrict CORS to approved frontend origins and remove unnecessary request-body logging.
- Reconcile old password-based login/signup paths with the passwordless Prisma schema.
- Align the hotel upload controller with the Prisma model: its upload mapping includes a location field that does not exist in the schema.
- Improve validation, input limits, pagination, error handling and reuse a shared Prisma client.
- Audit dependencies and reconcile lockfiles; frontend package.json and package-lock.json specify different Next.js versions.
- Repair the backend dev script by installing nodemon as an explicit dev dependency or using a supported alternative.
- Add automated unit/integration tests and CI checks, then verify authentication, uploads, reviews, search, fresh database migration, frontend build and integrations in an isolated test environment.
- Confirm ownership, contributor attribution, and publication rights for the repository and included media. No new license was assigned.

## Verification

Backend JavaScript syntax was checked using Node.js. This is not equivalent to running the backend. Full runtime tests and the frontend production build have not been performed.
