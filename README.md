# Vastra Boutique (`EC-02`) — Heirloom Indian Ethnic Wear Storefront

Portfolio storefront built on **Engine A (Minimalist Editorial)** with **Next.js 15 App Router** (Vercel) and **Java 21 / Spring Boot 3.4 + MongoDB** (`vastra.attsoftech.in`).

## Signature Features
- **Interactive Ethnic Garment Size Chart Modal (`IN / CM`)** — Tabs for **Blouses (Choli)**, **Sarees & Drapes**, **Kurtas & Anarkalis**, and **Lehengas**, plus an instant Bust/Waist/Height Fit Finder.
- **Custom Blouse & Fit Notes Studio** — Toggle **Unstitched Piece**, **Standard Ready**, or **Made-to-Measure Custom Blouse (+₹1,499)** with front/back neckline selector, sleeve style, padding, optional **Fall & Pico (+₹699)**, exact inch measurements, and Masterji tailoring notes persisted end-to-end across **Cart → Checkout → MongoDB Order → Order Tracker → Boutique Ops Admin (`/admin`)**.
- **Shop-the-Look Editorial Plates** — Clickable coordinate hotspots opening the Quick-View Drawer directly.
- **Bridal & Festive Styling Appointments (`/api/appointments`)** — Live MongoDB consultation booking form.
- **Boutique Ops Console (`/admin`)** — Protected JWT console to review Masterji tailoring measurement cards per order, advance tailoring stages (`confirmed` → `cutting_tailoring` → `quality_check` → `dispatched` → `delivered`), adjust weave stock, and confirm appointments.

## Structure
```
EC-02-vastra-boutique/
├── frontend/   # Next.js 15 App Router + TypeScript + Tailwind CSS v4 (Vercel)
└── backend/    # Java 21 + Spring Boot 3.4 + Spring Data MongoDB (Docker-ready)
```

## Local Development

### 1. Backend (Java 21 + Maven or Docker)
```bash
cd backend
cp .env.example .env
# Default MONGODB_URI points to mongodb://127.0.0.1:27017/vastra
# Export env vars (or load via IDE / Docker) and run:
mvn spring-boot:run
```
Or with Docker:
```bash
cd backend
docker build -t vastra-backend .
docker run -p 8080:8080 \
  -e MONGODB_URI="mongodb://host.docker.internal:27017/vastra" \
  -e ADMIN_PASSWORD="your-strong-password" \
  -e JWT_SECRET="your-random-secret-at-least-32-chars-long" \
  vastra-backend
```
*(Idempotent `DataInitializer` automatically seeds 1 editorial collection, 11 garments, and 2 promo codes `FESTIVE10` & `FIRST1000` on startup.)*

### 2. Frontend
```bash
cd frontend
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8080
npm install
npm run dev
```

## Deployment Notes
- **Backend:** Deploy `backend/Dockerfile` to Railway, Render, Fly.io, or Cloud Run with `MONGODB_URI`, `CORS_ORIGIN`, `ADMIN_PASSWORD`, and `JWT_SECRET` (min 32 chars).
- **Frontend:** Deploy `frontend/` to Vercel (`Root Directory: frontend`) with `NEXT_PUBLIC_API_URL` pointing to the deployed Spring Boot API URL, then map `vastra.attsoftech.in`.
