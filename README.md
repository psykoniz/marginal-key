# 🔑 Marginal Key

**Application loyalty NFC** — Clé physique → Flammes → Avantages.

## Architecture

```
marginal-key/
├── apps/
│   ├── admin/          # Dashboard admin (React + Vite + Tailwind)
│   └── mobile/         # App mobile (React Native + Expo)
├── services/
│   └── api/            # API Express + Prisma (SQLite dev)
├── packages/
│   └── shared/         # Schémas Zod partagés (@marginal/shared)
├── scripts/            # Scripts utilitaires (fix Expo Windows)
├── infra/              # Docker Compose (Postgres + MailHog)
└── PRODUCT_VISION.md   # Vision produit et invariants métier
```

## Prérequis

- **Node.js** v18+ (recommandé : v20+)
- **npm** v9+

## 🚀 Quick Start

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp services/api/.env.example services/api/.env

# 3. Initialiser la base de données et seeder
npm run setup

# 4. Lancer l'API en mode développement
npm run dev:api
```

L'API tourne sur **http://localhost:3000** et sert :
| URL | Description |
|-----|-------------|
| `http://localhost:3000/api` | Endpoints API REST |
| `http://localhost:3000/admin` | Dashboard Admin (post-build) |

### Développement Admin (hot reload)

```bash
# Terminal 1 : API
npm run dev:api

# Terminal 2 : Admin avec Vite HMR
npm run dev:admin
```

### Développement Mobile

```bash
cd apps/mobile
npx expo start
```

> 💡 Sur web/émulateur, le NFC n'est pas disponible. Utilisez le bouton **"Simuler Tap"** sur l'écran de scan.

## 🔐 Credentials de développement

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Admin | `admin@marginal.com` | `admin123` |
| User | `user@marginal.com` | `password123` |

## 📦 Workspaces

| Package | Chemin | Description |
|---------|--------|-------------|
| `@marginal/api` | `services/api` | API Express, Prisma, JWT auth |
| `@marginal/admin` | `apps/admin` | Dashboard admin React |
| `@marginal/mobile` | `apps/mobile` | App mobile Expo |
| `@marginal/shared` | `packages/shared` | Schémas Zod (validation) |

## 🔥 Boucle Cœur

```
Créer un compte → Lier sa clé NFC → Taper → Gagner des Flammes → Échanger des Avantages
```

Voir [PRODUCT_VISION.md](./PRODUCT_VISION.md) pour la vision produit complète et les invariants métier.

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` — Inscription
- `POST /api/auth/login` — Connexion

### Mobile (authentifié)
- `POST /api/keys/claim` — Lier une clé NFC
- `GET /api/keys/me` — Mes clés
- `POST /api/tap` — Taper (gagner des Flammes)
- `GET /api/taps/me` — Historique des taps
- `GET /api/advantages` — Avantages disponibles
- `POST /api/redemptions` — Échanger des Flammes
- `GET /api/events` — Événements
- `GET /api/me` — Mon profil

### Admin (authentifié + rôle ADMIN)
- `GET /api/admin/stats` — Statistiques temps réel
- `GET /api/admin/users` — Liste des membres
- `GET /api/admin/keys` — Inventaire des clés NFC
- `POST /api/admin/keys` — Créer une clé
- `POST /api/admin/redemptions/validate` — Valider un coupon
- `POST /api/events/:id/checkin` — Check-in événement

## 🛠️ Scripts disponibles

| Script | Description |
|--------|-------------|
| `npm run setup` | Init DB + seed + build admin |
| `npm run dev:api` | Lance l'API avec hot reload |
| `npm run dev:admin` | Lance le dashboard admin (Vite HMR) |
| `npm run check:critical` | Typecheck API + Mobile |

## 🐳 Infrastructure (optionnel)

```bash
cd infra
docker-compose up -d   # Postgres + MailHog
```

## 📄 Contribuer

Voir [CONTRIBUTING.md](./CONTRIBUTING.md) pour les conventions et le workflow.
