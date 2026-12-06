# Travlr Getaways (CS 465 / CS 499 Milestone Two)

**Author:** Shawn Zellner  
**Case Study:** [Travlr Getaways on exal-001.github.io](https://exal-001.github.io/projects/travlr-getaways/)

## Overview

Travlr Getaways is a full-stack MEAN travel booking application with two interfaces backed by a shared MongoDB database:
- **Customer Portal (`cs465-fullstack-ui-polish/app_server/`):** Server-rendered Handlebars pages for browsing travel packages.
- **Admin Console (`cs465-fullstack-ui-polish/app_admin/`):** Angular single-page application for managing trip records through the REST API (`app_api/`).

## CS 499 Milestone Two Enhancements

1. **Custom Admin Role-Based Access Control (RBAC):**
   - `app_api/models/user.js` signs JWT payloads containing the user's `role` claim alongside `_id`, `email`, and `name`.
   - `app_api/routes/index.js` pairs `authenticateJWT` with `requireAdmin` so protected `POST`, `PUT`, and `DELETE` trip mutations (`app_api/controllers/trips.js`) reject unauthenticated requests (`401`) and authenticated non-`"Admin"` users (`403 Forbidden`).
   - `app_admin/src/app/utils/jwt-interceptor.ts` attaches bearer tokens automatically on administrative API calls.
2. **Multi-Container Docker Setup:**
   - `docker-compose.yml` orchestrates three isolated services (`mongodb`, `backend`, `frontend`) over `travlr-network`, pairing `cs465-fullstack-ui-polish/Dockerfile` (Node.js/Express) and `cs465-fullstack-ui-polish/app_admin/Dockerfile` (multi-stage Angular build served by Nginx).

## Running with Docker Compose

1. Copy `.env.example` to `.env` and set a strong `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```
2. Build and start all services:
   ```bash
   docker compose up --build
   ```
3. Endpoints and ports:
   - Customer Handlebars site & REST API: `http://localhost:3000` (`/api/trips`)
   - Angular Admin SPA: `http://localhost:4200`
   - MongoDB: `localhost:27017`

## Verifying API & RBAC Behavior

- `GET /api/trips` and `GET /api/trips/:tripCode` return trip records publicly (`200`).
- `POST /api/trips`, `PUT /api/trips/:tripCode`, and `DELETE /api/trips/:tripCode` return `401` without a valid bearer token, `403` when the token's `role` is not `"Admin"`, and `200`/`201`/`204` for authorized `"Admin"` requests.
