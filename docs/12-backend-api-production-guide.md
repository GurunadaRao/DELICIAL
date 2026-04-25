# 12 Backend and API Production Guide

## 1. Purpose

This document is the authoritative backend/API reference for Delicial.
It covers:

1. Backend architecture and module responsibilities.
2. API standards and contracts.
3. Security and production-ready operating principles.
4. Complete endpoint catalog.
5. Client-to-server endpoint connection audit.

## 2. Backend Architecture

Delicial server follows a layered architecture:

1. `presentation` layer:

- Express routes and controllers.
- Validates request shape, maps HTTP status, returns API envelope.

2. `application` layer:

- Business rules and orchestration services.
- Example: product filtering and chat response logic.

3. `infrastructure` layer:

- Data repositories and persistence interactions.

4. `modules/auth`:

- Isolated authentication domain (routes, service, token, repository, model).

5. `shared`:

- Common middleware (`requireAuth`), response helpers, env/security utilities.

## 3. Runtime and Base Paths

1. Server default port: `3000` (configurable by `PORT`).
2. API base path: `/api/v1`.
3. Health endpoints:

- `GET /health`
- `GET /ready`

Mounted route groups:

1. `/api/v1/products`
2. `/api/v1/chat`
3. `/api/v1/auth`
4. `/api/v1/cart`
5. `/api/v1/orders`
6. `/api/v1/reservations`
7. `/api/v1/contact`

## 4. API Contract Standard

### 4.1 Success Envelope

All successful responses use:

```json
{
  "success": true,
  "data": {}
}
```

### 4.2 Error Envelope

All failures use:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details": []
  }
}
```

Notes:

1. `details` is optional.
2. App-level middleware adds `requestId` in global error/404 handlers.
3. Controllers primarily use shared `ok/fail` helpers for consistency.

### 4.3 Auth Standard

1. Bearer token in `Authorization: Bearer <accessToken>`.
2. Protected endpoints use `requireAuth` middleware.
3. Auth tokens:

- Access token: default `15m`.
- Refresh token: default `7d`.

## 5. Production-Ready Principles (Current + Required)

### 5.1 Implemented

1. Versioned API namespace (`/api/v1`).
2. Secure response headers via Helmet.
3. CORS allow-list behavior for dev/prod.
4. Global rate limit and chat-specific rate limit.
5. Structured request logging with request ID.
6. Centralized error envelope handling.
7. Input checks for critical write endpoints.
8. Password hashing and refresh token hashing.

### 5.2 Recommended to Fully Harden

1. Add OpenAPI/Swagger contract and CI contract checks.
2. Add strict schema validation (Joi/Zod) for every endpoint payload.
3. Add refresh-token rotation replay detection and token family revocation.
4. Implement payment webhook verification and idempotency key enforcement.
5. Add role-based authorization checks for admin-only APIs.
6. Add integration and e2e test coverage for all critical flows.
7. Add metrics/tracing export (latency, error-rate, saturation).
8. Add data retention and audit policy for support/contact records.

## 6. Endpoint Catalog

## 6.1 Health

1. `GET /health`

- Purpose: liveness probe.
- Auth: no.

2. `GET /ready`

- Purpose: readiness probe (checks Mongo connection state).
- Auth: no.

## 6.2 Products

1. `GET /api/v1/products`

- Purpose: list products.
- Query params:
- `category` string
- `search` string
- `featured` boolean-like (`"true"`)
- `limit` number (bounded to 1..100)
- `includeUnavailable` boolean-like
- Auth: no.

2. `GET /api/v1/products/:id`

- Purpose: product details + related products.
- Auth: no.

## 6.3 Chat

1. `POST /api/v1/chat/message`

- Purpose: chatbot response with citations.
- Body:

```json
{ "message": "text" }
```

- Auth: no.
- Rate-limited by chat limiter.

## 6.4 Authentication

1. `POST /api/v1/auth/signup`

- Body: `{ name, email, password }`
- Auth: no.

2. `POST /api/v1/auth/login`

- Body: `{ email, password }`
- Auth: no.

3. `POST /api/v1/auth/google`

- Body: `{ idToken }`
- Auth: no.
- Current behavior: service returns not implemented (`501`) until backend Google verification is completed.

4. `POST /api/v1/auth/refresh`

- Body: `{ refreshToken }`
- Auth: no.

5. `GET /api/v1/auth/me`

- Purpose: current user profile.
- Auth: yes.

6. `PATCH /api/v1/auth/me`

- Purpose: profile update.
- Auth: yes.

7. `POST /api/v1/auth/logout`

- Purpose: invalidate stored refresh token hash.
- Auth: yes.

## 6.5 Cart

1. `GET /api/v1/cart`

- Purpose: current user cart.
- Auth: yes.

2. `POST /api/v1/cart/items`

- Body: `{ productId, quantity }`
- Auth: yes.

3. `PATCH /api/v1/cart/items/:itemId`

- Body: `{ quantity }`
- Auth: yes.

4. `DELETE /api/v1/cart/items/:itemId`

- Auth: yes.

## 6.6 Orders

1. `POST /api/v1/orders`

- Body includes:
- `totalAmount`
- `paymentMethod` (`cod` or `online`)
- `paymentStatus`
- `orderItems[]`
- `deliveryAddress`
- Auth: yes.

2. `GET /api/v1/orders/my`

- Purpose: order history for authenticated user.
- Auth: yes.

## 6.7 Reservations

1. `POST /api/v1/reservations`

- Body includes:
- `name`, `phone`, `email`, `guests`, `date`, `time`
- optional `occasion`, `notes`
- Auth: yes.
- Slot rule: rejects when confirmed reservations for same date/time >= 20.

2. `GET /api/v1/reservations/my`

- Purpose: reservation history for authenticated user.
- Auth: yes.

3. `PATCH /api/v1/reservations/:id/cancel`

- Purpose: cancel own reservation.
- Auth: yes.

## 6.8 Contact

1. `POST /api/v1/contact`

- Body: `{ name, email, subject, message, phone? }`
- Auth: no.

## 7. Data Model Snapshot

1. `Product`

- Core commerce catalog attributes and dietary flags.
- Indexes: category, featured, availability+category.

2. `AuthUser`

- Identity, auth provider, role, refresh token hash, profile fields.

3. `Cart`

- One cart per user (`userId` unique), embedded cart items.

4. `Order`

- User order history, payment state, embedded items, delivery address.

5. `Reservation`

- Time-slot booking with status (`Confirmed`, `Cancelled`) and slot index.

6. `ContactSubmission`

- Support inbound messages with status lifecycle.

## 8. Client-to-Server Endpoint Connection Audit

This section cross-checks currently implemented client calls against backend routes.

### 8.1 Connected and Valid

1. Auth:

- Client calls:
- `POST /auth/login`
- `POST /auth/signup`
- `POST /auth/google`
- `GET /auth/me`
- `PATCH /auth/me`
- Server routes: all present under `/api/v1/auth/*`.

2. Products:

- Client calls:
- `GET /products`
- `GET /products?featured=true&limit=...`
- `GET /products/:id`
- Server routes: present.

3. Chat:

- Client call: `POST /chat/message`
- Server route: present.

4. Cart:

- Client call: `POST /cart/items`
- Server route: present.

5. Orders:

- Client calls: `POST /orders`, `GET /orders/my`
- Server routes: present.

6. Reservations:

- Client calls: `POST /reservations`, `GET /reservations/my`
- Server routes: present.

7. Contact:

- Client call: `POST /contact`
- Server route: present.

### 8.2 Backend Endpoints Not Currently Called by Client

1. `POST /api/v1/auth/refresh`
2. `POST /api/v1/auth/logout`
3. `GET /api/v1/cart`
4. `PATCH /api/v1/cart/items/:itemId`
5. `DELETE /api/v1/cart/items/:itemId`
6. `PATCH /api/v1/reservations/:id/cancel`

These are valid server capabilities and can be integrated for stronger session lifecycle and server-authoritative cart UX.

### 8.3 Known Behavioral Gap

1. `POST /api/v1/auth/google` exists but service currently returns `501 GOOGLE_AUTH_NOT_IMPLEMENTED`.
2. Client correctly includes fallback behavior for this case.

## 9. Operational Checklist for Production

1. Ensure Atlas/network access (IP allow-list) for all deployment environments.
2. Set strong JWT secrets and rotate regularly.
3. Restrict CORS to approved origins only.
4. Add API contract tests and critical flow integration tests.
5. Add payment webhook signature verification before enabling live online payments.
6. Monitor rate-limit metrics and tune per route profile.
7. Implement backup/restore and migration runbook.

## 10. Change Management

When adding or changing endpoints:

1. Update route/controller and validation.
2. Update this document in the same PR.
3. Add/update client mapping in section 8.
4. Add tests for success and failure envelopes.
