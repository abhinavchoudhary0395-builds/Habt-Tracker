# Habit Tracker with Streaks

A full-stack habit tracker where calendar days, not elapsed hours, determine streaks. Users register with an IANA timezone, manage their own habits, check in today or backfill a prior day, and see server-calculated streak statistics.

## Stack

React + Vite + Tailwind + React Router + Axios on the client; Express, MongoDB/Mongoose, JWT, bcrypt, Zod, and Luxon on the API.

## Run locally

1. Install dependencies: `npm run install:all`
2. Copy `server/.env.example` to `server/.env`, set a secure `JWT_SECRET`, and ensure MongoDB is running. `docker compose up -d mongo` starts a local database.
3. Copy `client/.env.example` to `client/.env` if the default API URL is unsuitable.
4. Start both apps: `npm run dev`. The client runs at Vite's displayed URL (normally `http://localhost:5173`).
5. Run the timezone utility tests with `npm test`.

## API

All `/api/habits` routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register with `email`, `password`, `timezone` |
| POST | `/api/auth/login` | Receive a JWT |
| GET | `/api/auth/me` | Current user |
| GET/POST | `/api/habits` | List/create owned habits |
| GET/PUT/DELETE | `/api/habits/:id` | Read/update/delete an owned habit |
| POST | `/api/habits/:id/checkins` | Check in today or send `{ "localDate": "YYYY-MM-DD" }` |
| GET | `/api/habits/:id/checkins` | Descending history and computed stats |

## Data model and streak rules

`User` holds an email, bcrypt password hash, and required validated IANA timezone. `Habit` belongs to exactly one user. `CheckIn` stores both `checkedAtUtc` (the actual instant) and `localDate` (the `YYYY-MM-DD` date in the user's timezone); a unique `{ habitId, localDate }` index prevents duplicate day credits even under concurrent requests.

Luxon performs all date work. The current streak ends today when possible, otherwise yesterday; it is zero if neither is checked. The longest streak scans unique sorted local dates. No code divides milliseconds by 24 hours, so DST and timezone transitions cannot corrupt a streak. A user in `Asia/Kolkata` checking in at `2026-03-10T14:30Z` and `2026-03-11T10:30Z` receives two days despite only 20 hours passing.

## Design notes

The frontend renders API-provided statistics and never calculates streaks. Backend controllers own HTTP concerns, schemas validate input, models enforce persistence constraints, and reusable local-date utilities isolate the timezone-sensitive logic. The included Jest tests cover Kolkata and DST calendar behavior, current/longest streak cases, backfill effects, and date rejection helpers. Integration authentication/ownership testing can be added with `mongodb-memory-server` for CI environments.
---

# Implementation Walkthrough

## Overview

This is a full-stack Habit Tracker application built using React, Node.js, Express, and MongoDB.

The main goal of the project is to allow users to create habits, check in once per day, backfill previous dates, and track their current and longest streaks.

The most important implementation requirement is that streaks are calculated based on the user's **local calendar day**, not based on elapsed hours.

---

## Application Architecture

### Frontend

The frontend is built using React and includes:

- User registration and login
- Protected routes
- Habit creation and editing
- Daily check-ins
- Backfilling previous dates
- Habit history
- Current streak display
- Longest streak display
- Error handling

### Backend

The backend is built using Node.js and Express.

It handles:

- Authentication using JWT
- Habit CRUD operations
- Habit ownership validation
- Check-in validation
- Duplicate prevention
- Timezone-aware local day handling
- Server-side streak calculation

MongoDB is used to store users, habits, and check-ins.

---

# Local-Day Logic

The most important logic in this application is handling check-ins based on the user's local calendar day.

The local-day logic is isolated in:

```text
server/src/utils/localDate.js