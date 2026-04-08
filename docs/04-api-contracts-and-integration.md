# 04 API Contracts and Integration

## 1. API Standards

1. Versioned base path: /api/v1
2. JSON response envelope:
   - success: boolean
   - data: object or array
   - error: code, message, details
3. Validation with schema definitions for every write endpoint.
4. Use idempotency key for payment/order create operations.

## 2. Main Endpoint Groups

## Auth

- POST /auth/signup
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout

## Catalog

- GET /products
- GET /products/:id
- GET /categories

## Cart and Checkout

- GET /cart
- POST /cart/items
- PATCH /cart/items/:itemId
- DELETE /cart/items/:itemId

## Orders

- POST /orders
- GET /orders/:id
- GET /orders/my

## Reservations

- POST /reservations
- GET /reservations/my
- PATCH /reservations/:id/cancel

## Contact

- POST /contact

## 3. Integration Contracts

1. Payment gateway webhook must verify signature.
2. Notification retries should be idempotent.
3. External calls require timeouts and retry policy.

## 4. Backward Compatibility Policy

1. Do not break existing response fields in minor releases.
2. Add fields as optional first.
3. Deprecate old endpoints with a clear timeline.
