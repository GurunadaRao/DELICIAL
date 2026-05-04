# Client Architecture (3-Tier)

This client follows a lightweight layered structure for scalability and testability.

## Layers

- pages/components/hooks: React UI and UI state.
- services: Use-case orchestration for the UI.
- repositories: Data access and API-backed adapters.

## Current Product Flow

- hooks/useMenuProducts.js
- services/productService.js
- repositories/productRepository.js

## Rules

- Pages and components should not call axios directly.
- Data access belongs in repositories.
- Business decisions belong in services.
- UI state management belongs in hooks/components.
