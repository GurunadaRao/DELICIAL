# 02 System Design Architecture

## 1. Architecture Style

Use a modular monolith with clear domain boundaries, designed to evolve into services when scale requires it.

## 2. High-Level Components

1. Client (React + Vite)
   - Presentation components
   - Feature modules
   - API adapter layer
2. Backend (Node.js + Express)
   - API routes (presentation layer)
   - Application services (business logic)
   - Repositories (data access)
3. Data stores
   - MongoDB for primary entities
   - Redis for cache/session/rate-limit state (recommended next)
4. Integrations
   - Payment gateway
   - Email/notification provider

## 3. Layered Backend Design

1. Presentation layer
   - Request parsing
   - Input validation
   - Response formatting
2. Application layer
   - Domain workflows
   - Transaction rules
   - Orchestration
3. Infrastructure layer
   - DB repositories
   - External API clients

## 4. Frontend Feature Architecture

1. pages: route-level screens
2. components: reusable UI blocks
3. application/services: business-facing service calls
4. infrastructure/repositories: API/local data source switching
5. presentation/hooks: view model and state orchestration

## 5. Core Sequence Flows

### Checkout Flow

1. Client validates cart and user details.
2. Client sends order request with idempotency key.
3. Backend validates pricing snapshot.
4. Backend creates order and payment intent.
5. Payment callback updates final order state.

### Reservation Flow

1. Client collects multi-step form data.
2. Backend validates time slot and capacity.
3. Backend creates reservation record.
4. Notification service sends confirmation.

## 6. Scalability Strategy

1. Cache read-heavy catalog endpoints.
2. Add pagination and query indexes.
3. Move long-running tasks to async workers.
4. Split domains into services only when required by load/team size.
