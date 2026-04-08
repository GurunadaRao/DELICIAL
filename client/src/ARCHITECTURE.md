# Client Architecture (3-Tier)

This client follows a layered structure for scalability and testability.

## Layers

- presentation: React pages, components, and hooks that manage UI state and user interaction.
- application: Use-case services that orchestrate business rules for the UI.
- infrastructure: API clients, repositories, and data adapters that talk to external systems.

## Current Product Flow

- presentation/hooks/useMenuProducts.js
- application/services/productService.js
- infrastructure/repositories/productRepository.js
- infrastructure/http/apiClient.js

## Rules

- Pages and components should not call axios directly.
- Data access belongs in repositories.
- Business decisions belong in services.
- UI state management belongs in hooks/components.
