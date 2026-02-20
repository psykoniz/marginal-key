# Marginal Key

A full-stack application for NFC key loyalty, events, and rewards.

## Tech Stack
- **Monorepo**: pnpm workspaces
- **API**: Express + Prisma (SQLite for dev)
- **Admin**: React + Vite + Tailwind CSS
- **Mobile**: React Native (Expo) + TypeScript

## Prerequisites
- Node.js (v18+)
- pnpm
- Docker (optional, for Postgres if you switch from SQLite)
- Expo CLI (`npm install -g expo-cli`)

## Setup & Run Instructions

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Run Setup**
   This command initializes the database, seeds it, and builds the admin and mobile (web) apps.
   ```bash
   npm run setup
   ```

3. **Start the Application**
   This starts the API server which serves the Admin dashboard on `/admin` and the Mobile app on `/`.
   ```bash
   npm run start:api
   ```
   - **Mobile App (Web)**: `http://localhost:3000/`
   - **Admin Dashboard**: `http://localhost:3000/admin`
   - **API Base**: `http://localhost:3000/api`

## Mobile App Notes (NFC)
- **Web/Emulator Simulation**: Since NFC isn't available on web or emulators, use the **"Simuler Tap"** button on the NFC scan screen to simulate a successful scan of `KEY-001`.
- **Native Development**: To test real NFC, you must build the native app using `npx expo run:android` or `npx expo run:ios`.

## Admin Dashboard
- **Login**: `admin@marginal.com` / `admin123`
- **Features**: Manage events, advantages, and perform manual check-ins for keys.

## Environment Variables
The application uses default values for development, but you can configure them in `services/api/.env`.
- `JWT_SECRET`: Secret for token signing.
- `DATABASE_URL`: Prisma connection string (defaults to SQLite).
