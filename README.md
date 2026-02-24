# Village des Valeurs — E-Commerce Platform

Production-ready bilingual (FR/EN) e-commerce platform for Village des Valeurs (Savers Canada), enabling customers to browse, purchase, and receive delivery of curated second-hand items.

## Tech Stack

| Layer      | Technology                                                                 |
|------------|----------------------------------------------------------------------------|
| Frontend   | React 18 + TypeScript, Vite, Tailwind CSS, Shadcn/UI, Zustand, TanStack Query |
| Backend    | Java 21, Spring Boot 3.x, Spring Security 6, JWT                          |
| Database   | PostgreSQL 16 (primary), Redis 7 (cache / sessions)                       |
| Payments   | Stripe                                                                     |
| Media      | Cloudinary (video + image hosting)                                         |
| Email      | Spring Mail + Thymeleaf templates                                          |
| DevOps     | Docker + Docker Compose                                                    |

## Quick Start

### Prerequisites
- Docker Desktop ≥ 4.x
- Java 21 (for local backend dev)
- Node.js ≥ 20 (for local frontend dev)

### 1. Clone & configure
```bash
git clone <repo-url>
cd savers
cp .env.example .env
# Edit .env with your credentials
```

### 2. Start all services
```bash
docker compose up --build
```

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000      |
| Backend  | http://localhost:8080      |
| Swagger  | http://localhost:8080/swagger-ui.html |
| PgAdmin  | Connect to localhost:5432  |

### 3. Local development (without Docker)

**Backend:**
```bash
cd backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
savers/
├── backend/                    # Spring Boot API
│   └── src/main/java/com/villagedesvaleurs/
│       ├── auth/               # JWT auth module
│       ├── user/               # User & Address entities
│       ├── employee/           # Employee management
│       ├── product/            # Product catalog (Phase 2)
│       ├── order/              # Orders + Stripe (Phase 3)
│       ├── coupon/             # Coupon engine (Phase 3)
│       ├── donation/           # Donation + coupon rewards
│       ├── discount/           # Tag-color discount engine
│       ├── support/            # Support tickets
│       ├── store/              # Store locator
│       ├── notification/       # Email service
│       ├── config/             # Security, CORS, Redis, OpenAPI
│       └── common/             # Shared exceptions, DTOs, audit
├── frontend/                   # React SPA
│   └── src/
│       ├── api/                # Axios instances + API calls
│       ├── components/         # Shared UI components
│       ├── features/           # Feature-sliced modules
│       ├── hooks/              # Custom React hooks
│       ├── i18n/               # FR/EN translation files
│       ├── pages/              # One file per route
│       ├── routes/             # Route definitions + guards
│       ├── store/              # Zustand global stores
│       ├── styles/             # Global CSS + design tokens
│       └── types/              # TypeScript interfaces
└── docker-compose.yml
```

## Default Admin Account (seed data)
- **Email:** admin@villagedesvaleurs.ca
- **Password:** Admin1234!
- **Role:** SUPER_ADMIN

> ⚠️ Change this immediately in production.

## Environment Variables
See `.env.example` for a full list of required environment variables.

## API Documentation
Swagger UI is available at `http://localhost:8080/swagger-ui.html` when the backend is running.

## Build Phases
- ✅ **Phase 1** — Foundation (Auth, Users, Employees, DB Schema)
- 🔲 **Phase 2** — Products, Media, Search, Tag-Color Discounts
- 🔲 **Phase 3** — Cart, Checkout, Stripe, Orders, Coupons
- 🔲 **Phase 4** — Admin Dashboard UI
- 🔲 **Phase 5** — Support Tickets, Email Templates, Security Hardening

## License
Proprietary — Village des Valeurs / Savers Canada
