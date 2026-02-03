# Hybrid React + Moodle Platform

This repository contains a hybrid learning platform where a modern React client delivers the primary user experience while Moodle remains the system of record for data, submissions, and core LMS capabilities. The React frontend covers roughly 90% of day-to-day user interactions, and Moodle provides authoritative storage and workflows.

## High-Level Overview

- React (Vite) client is the primary interface for learners and administrators.
- Moodle is the source of truth for users, courses, grades, and submissions.
- Optional server and infra layers provide proxying, routing, and deployment support.
- No data migration is performed; Moodle's database remains authoritative.

## Architecture

Client (React) responsibilities:
- User-facing UI and flows.
- Calls to Moodle Web Services or proxied APIs.
- Authentication experience and session handling in the client context.

Moodle responsibilities:
- Authoritative data storage (users, courses, grades, submissions).
- Core LMS workflows and business rules.
- Web Services endpoints for the client or proxy layer.

Communication:
- React communicates with Moodle via Web Services and/or a proxy layer.
- If the `server` is used, it can centralize API routing and protect credentials.
- The Moodle database is the system of record; there is no data migration.

## Folder Structure

- `client` Vite + React frontend (primary UI).
- `moodle` Moodle PHP application (existing system, unchanged).
- `server` Optional backend/proxy services.
- `infra` Nginx and Docker configuration for local and deployment setups.

## Local Development

- React runs via Vite in `client`.
- Moodle runs via PHP server or a container, depending on your environment.
- `moodledata` is required for Moodle runtime storage and is never committed.
- Environment variables live in `client/.env.local`.

## Deployment Notes

- A reverse proxy serves both apps on the same domain.
- React is served at `/`.
- Moodle is served at `/moodle`.
- SSH is used for git access to ensure secure, audited deployment workflows.

## Safety Notes

- Never commit `moodledata`.
- Never commit `moodle/config.php`.
- Never commit `client/.env.local`.
