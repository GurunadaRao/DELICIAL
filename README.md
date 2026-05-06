# DELICIAL

A digital-first restaurant platform for menu discovery, food ordering, reservations, and customer engagement.

DELICIAL is built as a full-stack monorepo with a React + Vite frontend and a Node.js + Express + MongoDB backend. It includes authentication, cart/checkout, reservation workflows, chatbot support, and production-focused backend middleware (security headers, rate limiting, health/readiness probes, request IDs).

## Table of Contents

- [Product Overview](#product-overview)
- [Core Features](#core-features)
- [Tech Stack](#tech-stack)
- [Monorepo Structure](#monorepo-structure)
- [Quick Start (Local Development)](#quick-start-local-development)
- [Run with Docker](#run-with-docker)
- [Environment Variables](#environment-variables)
- [API Surface (High-Level)](#api-surface-high-level)
- [Scripts](#scripts)
- [Documentation](#documentation)
- [Deployment Notes](#deployment-notes)
- [Contributing](#contributing)

## Product Overview

DELICIAL targets three main user roles:

1. Guests: browse menu and discover products.
2. Registered users: authenticate, place orders, manage profile, and make reservations.
3. Admins: monitor operational workflows (catalog, orders, reservations).

Primary user journeys include:

1. Menu -> Product -> Cart -> Checkout -> Order success.
2. Reservation -> Preferences -> Payment options -> Confirmation.
3. Contact/support flow with chatbot-assisted experience.

## Core Features

- Authentication and protected routes
- Product catalog with category/product browsing
- Cart and checkout steps
- Reservation booking and payment options
- Contact/support pages and chatbot widget
- Backend API with:
  - CORS configuration
  - Security via Helmet
  - Rate limiting for write/chat endpoints
  - Structured request logging with request IDs
  - Prometheus metrics at `/metrics`
  - Health (`/health`) and readiness (`/ready`) endpoints

## Tech Stack

### Frontend

- React 19
- Vite 6
- React Router
- Zustand
- Axios
- Tailwind CSS
- Firebase (client-side integration)

### Backend

- Node.js (>= 18)
- Express 4
- MongoDB + Mongoose
- JWT-based auth
- Firebase Admin (Google auth verification)
- Helmet + express-rate-limit
- Upstash Redis (auth/session caching)

### Observability

- Prometheus scrapes `server:5000/metrics` in Docker Compose
- Grafana is available at `http://localhost:3001` with the Prometheus datasource and starter dashboard pre-provisioned

## Monorepo Structure

```text
DELICIAL/
  client/                  # React + Vite web app
  server/                  # Express API
  docs/                    # Product, architecture, API, NFR, roadmap docs
  docker-compose.yaml      # Local container orchestration
```

## Quick Start (Local Development)

### 1) Prerequisites

- Node.js 18+
- npm 9+
- MongoDB (local instance or Atlas)

### 2) Clone and install

```bash
git clone https://github.com/GUNA777448/DELICIAL.git
cd DELICIAL

cd client
npm install

cd ../server
npm install
```

### 3) Configure environment

- Create `server/.env` from `server/env.example` and fill required values.
- Optionally create `client/.env` for frontend runtime configuration.

### 4) Start backend

```bash
cd server
npm run dev
```

Server default URL: `http://localhost:5000`

### 5) Start frontend

In a new terminal:

```bash
cd client
npm run dev
```

Frontend default URL: `http://localhost:5173`

## Run with Docker

```bash
docker compose up --build
```

Default container mapping from current compose file:

- Client: `http://localhost:3000`
- Server: `http://localhost:5000`

## Environment Variables

### Backend (`server/.env`)

Use `server/env.example` as the source of truth.

```env
MONGO_URI=mongodb://localhost:27017/delicial
PORT=3000
NODE_ENV=development
CLIENT_URL=https://your-frontend-domain.com
JWT_SECRET=replace-with-strong-secret
JWT_REFRESH_SECRET=replace-with-strong-refresh-secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
AUTH_USER_CACHE_TTL_SECONDS=300
FIREBASE_PROJECT_ID=
FIREBASE_SERVICE_ACCOUNT_JSON=
```

### Frontend (`client/.env`, optional)

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_USE_LOCAL_PRODUCTS=true
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

## API Surface (High-Level)

Base path: `/api/v1`

- `GET /health` - liveness probe
- `GET /ready` - readiness probe (Mongo connectivity)
- `/api/v1/products` - product APIs
- `/api/v1/auth` - auth APIs
- `/api/v1/cart` - cart APIs
- `/api/v1/orders` - order APIs
- `/api/v1/reservations` - reservation APIs
- `/api/v1/contact` - contact/support APIs
- `/api/v1/chat` - chatbot APIs

## Scripts

### Client

```bash
npm run dev      # start Vite dev server
npm run build    # production build
npm run preview  # preview build
npm run lint     # lint project
```

### Server

```bash
npm run dev            # start with nodemon
npm start              # start with node
npm run seed:products  # seed products data
```

## Documentation

Start with:

- `docs/README.md`

Key docs include:

- Product vision and scope
- System architecture and domain model
- API contracts and integrations
- Implementation roadmap
- NFR, quality, testing, observability, and governance
- Chatbot Graph-RAG architecture
- Backend production guide

## Deployment Notes

- Frontend can be deployed on Vercel.
- Backend can be deployed on Render or other Node-compatible platforms.
- Set `CLIENT_URL` and `VITE_API_BASE_URL` correctly for production.
- Ensure all secrets are stored in platform env vars (never in source control).

## Contributing

1. Create a feature branch.
2. Make focused changes.
3. Run lint/tests applicable to the touched code.
4. Open a PR with clear scope and screenshots (for UI changes).
