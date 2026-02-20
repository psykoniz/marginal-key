# Contribuer à Marginal Key

## Structure du code

Le projet est un **monorepo npm workspaces** avec 4 packages :

- `packages/shared` — Schémas Zod de validation (source de vérité)
- `services/api` — API Express + Prisma
- `apps/admin` — Dashboard React + Tailwind
- `apps/mobile` — App Expo React Native

## Conventions

### TypeScript
- Pas de `any` dans le code nouveau (le legacy en contient, à nettoyer progressivement).
- Utiliser les schémas de `@marginal/shared` pour la validation.

### Styling (Admin)
- Tailwind CSS avec les tokens custom : `marginal-blue`, `marginal-orange`.
- Thème "Premium Dark" — voir les composants existants pour le style.

### API
- Toute route admin doit utiliser les middlewares `authenticate` + `requireAdmin`.
- Toute modification de Flammes doit créer une `FlammesTransaction` pour la traçabilité.

### Commits
```
type(scope): description courte

feat(api): add admin stats endpoint
fix(mobile): fix NFC simulation on web
style(admin): update dashboard card design
```

Types : `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `test`

## Workflow

1. Créer une branche depuis `main` : `feat/nom-feature`
2. Développer et tester localement
3. Vérifier que le typecheck passe : `npm run check:critical`
4. Relire la checklist de [PRODUCT_VISION.md](./PRODUCT_VISION.md) (section "Checklist avant merge")
5. Ouvrir une PR vers `main`

## Variables d'environnement

Copier `services/api/.env.example` → `services/api/.env` et ajuster si besoin.

## Base de données

```bash
# Générer le client Prisma
npm run prisma:generate --workspace=@marginal/api

# Pousser le schéma (reset destructif en dev)
npm run prisma:push --workspace=@marginal/api

# Seeder les données de test
npm run prisma:seed --workspace=@marginal/api
```

## Questions ?

Lire d'abord [PRODUCT_VISION.md](./PRODUCT_VISION.md) pour comprendre les invariants et le scope V1.
