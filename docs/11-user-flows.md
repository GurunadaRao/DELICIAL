# 11 User Flows

## 1. Scope

This document defines end-to-end user flows for Delicial v1, aligned with current product scope and implemented frontend/backend behavior.

## 2. Actors

1. Guest user
2. Authenticated customer
3. Admin user

## 3. Primary Flows

## Flow A: Guest Discovery to Product Intent

Goal: Move a first-time visitor from landing page to a product decision.

1. User opens home page.
2. User explores menu categories and featured items.
3. User opens product details from menu card.
4. User chooses one of:
   - add to cart
   - continue browsing

Alternate paths:

1. Search query returns no results -> show no-result state and clear action.
2. Product unavailable -> show fallback message and related items.

## Flow B: Authentication (Email/Password)

Goal: Authenticate user and create active session.

1. User opens login or signup page.
2. User submits credentials.
3. System validates payload.
4. Backend returns access and refresh tokens.
5. Client stores tokens and user state.
6. Navbar switches from Login/Sign Up to profile icon.

Failure paths:

1. Invalid credentials -> error toast and retry.
2. Expired token on later API calls -> clear session and redirect to login.

## Flow C: Authentication (Google + Firebase)

Goal: Sign in with Google and sync user to Firebase Firestore.

1. User clicks Continue with Google on login/signup.
2. Firebase popup completes Google auth.
3. Client gets Firebase idToken.
4. Client syncs user to Firestore `users/{uid}` document.
5. Client calls backend Google auth endpoint.
6. If backend is ready, use backend JWT session.
7. If backend returns not-implemented, use safe fallback session.

Data written to Firestore `users` collection:

1. uid
2. email
3. displayName
4. photoURL
5. provider
6. emailVerified
7. createdAt
8. lastLoginAt
9. updatedAt

## Flow D: Menu to Cart

Goal: Convert discovery to cart intent.

1. User browses menu cards.
2. User clicks Add to Cart on a card.
3. If not logged in -> redirect to login.
4. If logged in -> add item to local cart.
5. If item already exists -> increment quantity.
6. Show success feedback.

## Flow E: Checkout and Order Completion

Goal: Complete payment and persist order history.

1. User opens checkout/payment page.
2. System loads cart from local storage.
3. User confirms address/payment details.
4. Order payload is generated.
5. On success:
   - clear cart
   - append order to orderHistory
   - navigate to order success page

Failure paths:

1. Empty cart -> block checkout with actionable message.
2. Payment/API failure -> show retry state without losing cart.

## Flow F: Reservation

Goal: Allow table booking with guided multi-step UX.

1. User opens reservation flow.
2. User completes step fields (date/time/guests/preferences).
3. Client validates each step.
4. Reservation is submitted.
5. User sees confirmation message.

Failure paths:

1. Missing mandatory fields -> inline validation and stay on step.
2. Slot unavailable -> prompt for new slot.

## Flow G: Profile and Session Lifecycle

Goal: Manage identity data and order visibility.

1. Authenticated user opens profile via navbar icon.
2. User edits personal details and saves.
3. User reviews recent orders.
4. User logs out.
5. System clears tokens/session and returns user to login.

## Flow H: Support and Assistance

Goal: Resolve user questions quickly.

1. User opens chatbot widget or contact page.
2. User asks query or submits form.
3. System returns guidance or support acknowledgment.

## 4. Cross-Flow State Rules

1. Authenticated state controls navbar CTA visibility.
2. Protected actions require valid session:
   - add to cart
   - profile access
   - checkout
3. Cart is durable across refresh via local storage.
4. Profile and order history persist locally for v1 UX continuity.

## 5. Event Tracking Recommendations

1. `home_viewed`
2. `menu_item_viewed`
3. `menu_add_to_cart_clicked`
4. `auth_signup_submitted`
5. `auth_login_submitted`
6. `auth_google_started`
7. `auth_google_completed`
8. `checkout_started`
9. `checkout_completed`
10. `reservation_submitted`
11. `profile_updated`
12. `logout_clicked`

## 6. Success Metrics Mapping

1. Menu to cart conversion = `menu_add_to_cart_clicked` / `menu_item_viewed`
2. Checkout completion = `checkout_completed` / `checkout_started`
3. Reservation completion = confirmed reservations / reservation starts
4. Auth success rate = successful auth / auth attempts

## 7. Mermaid Overview

```mermaid
flowchart TD
  A[Open Home] --> B[Browse Menu]
  B --> C[Open Product]
  C --> D{Logged In?}
  D -- No --> E[Go to Login/Signup]
  D -- Yes --> F[Add to Cart]
  E --> G[Email Auth or Google Auth]
  G --> H[Session Active]
  H --> F
  F --> I[Checkout]
  I --> J{Payment Success?}
  J -- No --> I
  J -- Yes --> K[Order Success]
  H --> L[Profile]
  H --> M[Reservation]
  H --> N[Chatbot/Contact]
```

## 8. Sequential Implementation Plan (Frontend + Backend)

Use this as the execution checklist. Complete branches in order.

## Branch 1: `feat/foundation-user-flows`

Goal: establish shared contracts and reusable foundations for all flows.

Checklist:

- [x] Confirm `/api/v1` usage across all client service calls.
- [x] Enforce unified API response envelope for all implemented routes.
- [x] Add/verify request validation middleware for all write endpoints.
- [x] Standardize frontend error mapping (validation/auth/network/server).
- [x] Ensure token refresh + session clear behavior is consistent app-wide.
- [ ] Add baseline tests for envelope and validation failures.

## Branch 2: `feat/flow-a-discovery-intent`

Goal: deliver Flow A end-to-end.

Checklist:

- [x] Frontend: finalize category browsing, search, and no-result state.
- [x] Frontend: product details path from menu cards.
- [x] Frontend: unavailable-product fallback with alternative suggestions.
- [x] Backend: confirm/implement product list + product details endpoints.
- [x] Backend: support category/search filters with safe defaults.
- [ ] Testing: API coverage for search/filter/no-result + UI flow coverage.

## Branch 3: `feat/flow-b-auth-email`

Goal: deliver Flow B end-to-end.

Checklist:

- [x] Frontend: complete signup/login validation and submit UX.
- [x] Frontend: navbar auth-state switch and guarded route redirects.
- [x] Backend: signup/login/refresh/logout endpoints with robust auth checks.
- [x] Backend: refresh token rotation and invalidation on logout.
- [x] Backend: consistent auth error codes for invalid/expired sessions.
- [ ] Testing: integration tests for success/failure/expired-token paths.

## Branch 4: `feat/flow-c-auth-google-firebase`

Goal: deliver Flow C end-to-end.

Checklist:

- [ ] Frontend: finalize Google auth popup flow and state handling.
- [ ] Frontend: Firestore user sync with required `users` fields.
- [ ] Backend: verify Google/Firebase token and issue backend JWT session.
- [ ] Backend: upsert provider-linked user records and last-login updates.
- [ ] Frontend: keep explicit fallback only when backend route is unavailable.
- [ ] Testing: integration and UI tests for Google auth success/fallback.

## Branch 5: `feat/flow-d-menu-cart`

Goal: deliver Flow D end-to-end.

Checklist:

- [x] Frontend: Add to Cart action from menu cards.
- [x] Frontend: enforce login redirect for protected cart actions.
- [x] Frontend: quantity increment behavior for duplicate items.
- [x] Frontend: cart durability across page refresh.
- [x] Backend: implement/verify cart CRUD endpoints and item validation.
- [ ] Testing: API + UI coverage for add/increment/remove and auth gating.

## Branch 6: `feat/flow-e-checkout-orders`

Goal: deliver Flow E end-to-end.

Checklist:

- [x] Frontend: checkout page validation and empty-cart guard.
- [x] Frontend: preserve cart on payment/API failure and show retry UX.
- [x] Frontend: order success path clears cart and updates order history.
- [x] Backend: order create endpoint with idempotency key support.
- [ ] Backend: payment callback/webhook verification and order status updates.
- [ ] Testing: end-to-end checkout success/failure scenarios.

## Branch 7: `feat/flow-f-reservations`

Goal: deliver Flow F end-to-end.

Checklist:

- [x] Frontend: finalize multi-step reservation UX and per-step validation.
- [x] Frontend: clear recovery path for slot-unavailable responses.
- [x] Backend: reservation create endpoint with slot/capacity checks.
- [x] Backend: user reservation listing and cancellation behavior.
- [x] Data: add indexing for reservation time-slot queries.
- [ ] Testing: conflict and concurrency-focused reservation tests.

## Branch 8: `feat/flow-g-profile-session`

Goal: deliver Flow G end-to-end.

Checklist:

- [x] Frontend: profile view/edit UX and save states.
- [x] Frontend: recent orders rendering and empty-state handling.
- [x] Frontend: logout clears session and redirects correctly.
- [x] Backend: profile read/update endpoints with validation rules.
- [x] Backend: user orders endpoint for profile page consumption.
- [ ] Testing: API and UI checks for profile update and logout lifecycle.

## Branch 9: `feat/flow-h-support-contact-chatbot`

Goal: deliver Flow H end-to-end.

Checklist:

- [x] Frontend: contact form submit, success, and error states.
- [x] Frontend: chatbot widget fallback UX for backend timeouts/errors.
- [x] Backend: contact endpoint validation and acknowledgment response.
- [x] Backend: chatbot route guardrails (timeouts, rate limits, safe fallback).
- [ ] Testing: API + UI coverage for support completion paths.

## Branch 10: `feat/analytics-flow-events`

Goal: make all flows observable with measurable outcomes.

Checklist:

- [ ] Emit all recommended events in the corresponding flow steps.
- [ ] Validate event naming and payload consistency.
- [ ] Add backend correlation IDs for request-level tracing.
- [ ] Build a basic funnel for Menu->Cart->Checkout completion.

## Branch 11: `hardening-e2e-user-flows`

Goal: enforce production reliability and security.

Checklist:

- [ ] Extend rate-limiting policy by endpoint sensitivity.
- [ ] Verify security headers and auth/session hardening.
- [ ] Add/expand end-to-end tests for all primary and failure paths.
- [ ] Add alerting/monitoring checks for auth, checkout, reservation, chatbot.

## Branch 12: `release/user-flows-v1`

Goal: controlled release with rollback readiness.

Checklist:

- [ ] Merge all branches sequentially after green checks.
- [ ] Run regression suite for flows A-H.
- [ ] Validate documentation and operational runbook updates.
- [ ] Confirm rollback plan and release sign-off.

## 9. Definition of Done Per Branch

- [ ] Relevant frontend screens/components are complete.
- [ ] Required backend endpoints are implemented and validated.
- [ ] Unit/integration (and where needed e2e) tests are passing.
- [ ] Error and edge paths for that flow are explicitly covered.
- [ ] Events/observability for that flow are instrumented.
- [ ] Docs updated for any behavior/contract change.
