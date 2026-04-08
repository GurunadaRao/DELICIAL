# Server Architecture (3-Tier)

This backend is being aligned to a 3-tier architecture.

## Layers

- presentation: Route handlers and controllers for HTTP request/response concerns.
- application: Domain services that implement business use cases.
- infrastructure: Repository layer for data persistence and external integrations.

## Current Product Flow

- presentation/routes/productRoutes.js
- presentation/controllers/productController.js
- application/services/productService.js
- infrastructure/repositories/productRepository.js

## Rules

- Controllers should remain thin and delegate logic to services.
- Services should orchestrate business rules and call repositories.
- Repositories should own data access details.
- Keep response contracts stable at controller level.
