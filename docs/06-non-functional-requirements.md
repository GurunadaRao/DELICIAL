# 06 Non-Functional Requirements

## 1. Performance

1. Initial page interactive target: <= 2.5s on 4G.
2. API P95 latency target: <= 400ms for read endpoints.
3. Checkout and reservation write endpoints P95: <= 700ms.

## 2. Reliability

1. API uptime target: 99.9% monthly.
2. Error budget and on-call escalation rules.
3. Graceful fallback for non-critical failures.

## 3. Security

1. JWT with refresh rotation.
2. Role-based access controls for admin endpoints.
3. Input validation and output sanitization.
4. Secure secret management and no plaintext credentials in repo.

## 4. Scalability

1. Horizontal app scaling readiness.
2. Stateless APIs where possible.
3. Cache strategy for read-heavy routes.

## 5. Accessibility and UX

1. Mobile-first responsive layouts.
2. Keyboard navigation for key flows.
3. Color contrast and semantic labeling.

## 6. Maintainability

1. Clear module boundaries.
2. Linting and formatting checks in CI.
3. Architecture decision records for major changes.
