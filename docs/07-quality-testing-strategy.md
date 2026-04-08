# 07 Quality and Testing Strategy

## 1. Test Pyramid

1. Unit tests for business logic and utility functions.
2. Integration tests for API + DB behaviors.
3. End-to-end tests for user-critical journeys.

## 2. Critical E2E Scenarios

1. Menu browse -> product -> cart -> checkout -> order success.
2. Reservation creation -> confirmation message.
3. Login/signup session behavior.
4. Contact form submission flow.

## 3. API Contract Testing

1. Validate response schema for each endpoint.
2. Validate error contract for invalid inputs.
3. Verify backward compatibility in CI.

## 4. Performance Testing

1. Load test read-heavy catalog endpoints.
2. Stress test checkout and reservation endpoints.
3. Capture P50, P95, and error rates.

## 5. Release Quality Gates

1. Build and lint pass.
2. Unit and integration test thresholds met.
3. E2E smoke tests pass.
4. Security scan and dependency checks pass.
