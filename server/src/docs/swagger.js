const serverUrl = process.env.API_DOCS_SERVER_URL || "http://localhost:3000";

export const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Delicial API",
    version: "1.0.0",
    description: "Swagger UI for the Delicial backend API.",
  },
  servers: [
    {
      url: serverUrl,
      description: "API server",
    },
  ],
  tags: [
    { name: "Health", description: "Operational endpoints" },
    { name: "Auth", description: "Authentication and session endpoints" },
    { name: "Products", description: "Product catalog" },
    { name: "Cart", description: "Shopping cart" },
    { name: "Orders", description: "Order management" },
    { name: "Reservations", description: "Reservation workflows" },
    { name: "Contact", description: "Contact and support" },
    { name: "Chat", description: "Chatbot messaging" },
    { name: "Payments", description: "Payment intent creation" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      ApiError: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          error: {
            type: "object",
            properties: {
              code: { type: "string", example: "INTERNAL_SERVER_ERROR" },
              message: { type: "string", example: "Internal Server Error" },
              requestId: {
                type: "string",
                example: "9d2f3d5f-3f4d-4a0c-9bc4-6f6f8a0f1c12",
              },
            },
          },
        },
      },
      AuthCredentials: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", example: "user@example.com" },
          password: { type: "string", example: "StrongPassword123!" },
        },
      },
      GoogleAuthBody: {
        type: "object",
        required: ["firebaseToken"],
        properties: {
          firebaseToken: {
            type: "string",
            description: "Firebase ID token returned from Google sign-in",
          },
        },
      },
      RefreshBody: {
        type: "object",
        required: ["refreshToken"],
        properties: {
          refreshToken: {
            type: "string",
            description: "Refresh token issued during login",
          },
        },
      },
      CartItemBody: {
        type: "object",
        properties: {
          productId: { type: "string", example: "65f123abc456def789012345" },
          quantity: { type: "integer", example: 2 },
        },
      },
      ReservationBody: {
        type: "object",
        properties: {
          date: { type: "string", example: "2026-05-01" },
          time: { type: "string", example: "19:30" },
          guests: { type: "integer", example: 4 },
        },
      },
      ContactBody: {
        type: "object",
        properties: {
          name: { type: "string", example: "Alex Smith" },
          email: { type: "string", example: "alex@example.com" },
          message: { type: "string", example: "Please call me back" },
        },
      },
      ChatBody: {
        type: "object",
        properties: {
          message: { type: "string", example: "What are today's specials?" },
        },
      },
      PaymentIntentBody: {
        type: "object",
        properties: {
          amount: { type: "number", example: 2500 },
          currency: { type: "string", example: "usd" },
        },
      },
    },
  },
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Health check",
        responses: {
          200: { description: "Service is healthy" },
        },
      },
    },
    "/ready": {
      get: {
        tags: ["Health"],
        summary: "Readiness check",
        responses: {
          200: { description: "Database connected" },
          503: { description: "Database disconnected" },
        },
      },
    },
    "/api/v1/auth/signup": {
      post: {
        tags: ["Auth"],
        summary: "Create an account",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthCredentials" },
            },
          },
        },
        responses: { 200: { description: "Account created" } },
      },
    },
    "/api/v1/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login with email and password",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthCredentials" },
            },
          },
        },
        responses: { 200: { description: "Login successful" } },
      },
    },
    "/api/v1/auth/google": {
      post: {
        tags: ["Auth"],
        summary: "Login with a Firebase Google token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GoogleAuthBody" },
            },
          },
        },
        responses: { 200: { description: "Google login successful" } },
      },
    },
    "/api/v1/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Refresh access token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RefreshBody" },
            },
          },
        },
        responses: { 200: { description: "Token refreshed" } },
      },
    },
    "/api/v1/auth/me": {
      get: {
        tags: ["Auth"],
        security: [{ bearerAuth: [] }],
        summary: "Get current user",
        responses: { 200: { description: "Authenticated user" } },
      },
      patch: {
        tags: ["Auth"],
        security: [{ bearerAuth: [] }],
        summary: "Update current user",
        responses: { 200: { description: "User updated" } },
      },
    },
    "/api/v1/auth/logout": {
      post: {
        tags: ["Auth"],
        security: [{ bearerAuth: [] }],
        summary: "Logout current user",
        responses: { 200: { description: "Logged out" } },
      },
    },
    "/api/v1/products": {
      get: {
        tags: ["Products"],
        summary: "List products",
        responses: { 200: { description: "Product list" } },
      },
    },
    "/api/v1/products/{id}": {
      get: {
        tags: ["Products"],
        summary: "Get a product by id",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: { 200: { description: "Single product" } },
      },
    },
    "/api/v1/cart": {
      get: {
        tags: ["Cart"],
        security: [{ bearerAuth: [] }],
        summary: "Get the current cart",
        responses: { 200: { description: "Cart details" } },
      },
    },
    "/api/v1/cart/items": {
      post: {
        tags: ["Cart"],
        security: [{ bearerAuth: [] }],
        summary: "Add an item to cart",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CartItemBody" },
            },
          },
        },
        responses: { 200: { description: "Item added" } },
      },
    },
    "/api/v1/cart/items/{itemId}": {
      patch: {
        tags: ["Cart"],
        security: [{ bearerAuth: [] }],
        summary: "Update a cart item",
        parameters: [
          {
            name: "itemId",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: { 200: { description: "Item updated" } },
      },
      delete: {
        tags: ["Cart"],
        security: [{ bearerAuth: [] }],
        summary: "Remove a cart item",
        parameters: [
          {
            name: "itemId",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: { 200: { description: "Item removed" } },
      },
    },
    "/api/v1/orders": {
      post: {
        tags: ["Orders"],
        security: [{ bearerAuth: [] }],
        summary: "Create an order",
        responses: { 200: { description: "Order created" } },
      },
    },
    "/api/v1/orders/my": {
      get: {
        tags: ["Orders"],
        security: [{ bearerAuth: [] }],
        summary: "Get the current user orders",
        responses: { 200: { description: "User orders" } },
      },
    },
    "/api/v1/reservations": {
      post: {
        tags: ["Reservations"],
        security: [{ bearerAuth: [] }],
        summary: "Create a reservation",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ReservationBody" },
            },
          },
        },
        responses: { 200: { description: "Reservation created" } },
      },
    },
    "/api/v1/reservations/my": {
      get: {
        tags: ["Reservations"],
        security: [{ bearerAuth: [] }],
        summary: "Get user reservations",
        responses: { 200: { description: "Reservations list" } },
      },
    },
    "/api/v1/reservations/{id}/cancel": {
      patch: {
        tags: ["Reservations"],
        security: [{ bearerAuth: [] }],
        summary: "Cancel a reservation",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: { 200: { description: "Reservation cancelled" } },
      },
    },
    "/api/v1/contact": {
      post: {
        tags: ["Contact"],
        summary: "Submit a contact form",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ContactBody" },
            },
          },
        },
        responses: { 200: { description: "Message received" } },
      },
    },
    "/api/v1/chat/message": {
      post: {
        tags: ["Chat"],
        summary: "Send a chat message",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ChatBody" },
            },
          },
        },
        responses: { 200: { description: "Chat response" } },
      },
    },
    "/api/v1/payments/create-payment-intent": {
      post: {
        tags: ["Payments"],
        summary: "Create a payment intent",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PaymentIntentBody" },
            },
          },
        },
        responses: { 200: { description: "Payment intent created" } },
      },
    },
  },
};
