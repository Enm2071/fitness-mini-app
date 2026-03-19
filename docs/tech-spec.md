# Fitness Mini App Tech Spec

## Overview
This monorepo implements a small member management slice for a fitness business using a React/Vite frontend, an Express/TypeScript API, and PostgreSQL via Prisma.

## Endpoints
- `GET /health` — API health check.
- `POST /members` — create a member.
- `GET /members?q=` — list/search members by partial name or email.
- `GET /members/:memberId` — fetch a member summary.
- `GET /plans` — list active membership plans.
- `POST /members/:memberId/memberships` — assign a plan to a member.
- `POST /memberships/:membershipId/cancel` — cancel a membership.
- `POST /members/:memberId/check-ins` — record a member check-in.

## Example Requests / Responses
### Create member
`POST /members`
```json
{
  "firstName": "Taylor",
  "lastName": "Reed",
  "email": "taylor@example.com",
  "phone": "555-0100"
}
```
```json
{
  "id": "cm...",
  "firstName": "Taylor",
  "lastName": "Reed",
  "email": "taylor@example.com",
  "phone": "555-0100",
  "createdAt": "2026-03-18T20:00:00.000Z",
  "updatedAt": "2026-03-18T20:00:00.000Z"
}
```

### Assign membership
`POST /members/:memberId/memberships`
```json
{
  "planId": "cm...",
  "startDate": "2026-03-18"
}
```
```json
{
  "id": "cm...",
  "memberId": "cm...",
  "planId": "cm...",
  "startDate": "2026-03-18",
  "endDate": null,
  "cancellationEffectiveDate": null,
  "createdAt": "2026-03-18T20:05:00.000Z",
  "updatedAt": "2026-03-18T20:05:00.000Z"
}
```

### Member summary
`GET /members/:memberId`
```json
{
  "id": "cm...",
  "firstName": "Taylor",
  "lastName": "Reed",
  "email": "taylor@example.com",
  "phone": "555-0100",
  "activeMembership": {
    "id": "cm...",
    "memberId": "cm...",
    "planId": "cm...",
    "startDate": "2026-03-18",
    "endDate": null,
    "cancellationEffectiveDate": null,
    "isActive": true,
    "status": "ACTIVE",
    "plan": {
      "id": "cm...",
      "name": "Standard Monthly",
      "description": "Unlimited gym floor access and one class per week.",
      "priceCents": 4999,
      "billingInterval": "MONTHLY",
      "isActive": true,
      "createdAt": "2026-03-18T19:55:00.000Z",
      "updatedAt": "2026-03-18T19:55:00.000Z"
    }
  },
  "lastCheckInAt": "2026-03-18T20:10:00.000Z",
  "checkInCountLast30Days": 1
}
```

### Error shape
```json
{
  "message": "Member already has an active or overlapping membership",
  "code": "ACTIVE_MEMBERSHIP_EXISTS"
}
```

## Relational Schema
### Tables
- `members` — basic member profile data.
- `plans` — available plans with pricing and billing interval.
- `memberships` — a member’s plan assignment and effective dates.
- `check_ins` — visit records tied to both member and membership.

### Relationships
- `members 1 -> many memberships`
- `plans 1 -> many memberships`
- `members 1 -> many check_ins`
- `memberships 1 -> many check_ins`

### Constraints and Indexes
- `members.email` unique.
- `plans.name` unique.
- `memberships.member_id`, `memberships.plan_id` foreign keys.
- `check_ins.member_id`, `check_ins.membership_id` foreign keys.
- Check constraints ensure cancellation/end dates are on or after `start_date`.
- Indexes support member sorting/search and recent check-in lookups.
- PostgreSQL exclusion constraint `memberships_no_overlap` prevents overlapping membership date ranges for the same member.

## Business Rules
- First name, last name, and email are required.
- Email must be unique.
- Membership assignment requires `memberId`, `planId`, and `startDate`.
- A member can have at most one active/overlapping membership.
- Cancellation effective date must be on or after the membership start date.
- Check-ins require an active membership at the check-in timestamp.
- Member summary returns active membership, plan, last check-in timestamp, and 30-day check-in count.

## Validation Rules
- Request bodies, params, and query strings are validated with Zod.
- Invalid payloads return `400` with `VALIDATION_ERROR`.
- Missing records return `404`.
- Business-rule conflicts return `409`.
- Unexpected failures return `500`.

## Concurrency Note
The `POST /members/:memberId/memberships` flow prevents race conditions in two layers:
- The service runs inside a serializable transaction.
- The service takes a PostgreSQL advisory transaction lock keyed by `memberId`, so concurrent assignment requests for the same member serialize.
- The database also enforces the invariant with the `memberships_no_overlap` exclusion constraint, so even if two requests bypass application timing, PostgreSQL rejects overlapping membership ranges.

This combination protects the “at most one active membership” rule at both the application and database layers.

## If More Time
- Add pagination and total counts to `GET /members`.
- Add richer server-side logging and request IDs.
- Add edit member/profile update support.
- Add plan management screens and admin auth.
- Add frontend integration tests for member flows.
- Add containerized API/web services in `docker-compose.yml` for one-command local startup.
