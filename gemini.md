# Gemini Guide - Vision Produit Marginal Key

## But du document
Ce fichier sert de garde-fou produit.  
Toute evolution (code, UX, API, data model) doit renforcer la vision ci-dessous, pas la diluer.

## Vision de depart (a preserver)
Marginal Key est une experience loyalty/event basee sur une cle NFC physique.

Boucle coeur:
1. Un utilisateur cree son compte.
2. Il lie sa cle physique (claim code).
3. Il tape sa cle (NFC ou simulation web/dev) pour gagner des Flammes.
4. Il utilise ses Flammes pour debloquer des avantages.
5. En event, un admin valide le check-in et attribue des points supplementaires.

Si une proposition ne renforce pas cette boucle, elle est hors scope.

## Promesse produit
- Fusionner physique + digital (cle NFC -> action immediate dans l'app).
- Donner une progression visible (Flammes, historique, redemptions).
- Recompenser la participation (taps quotidiens + presence en event).
- Garder une UX premium, simple et orientee action.

## Scope V1 (must-have)
- Mobile:
  - Auth: register/login/logout.
  - Liaison de cle via claim code.
  - Tap NFC (ou simulation en environnement non-NFC).
  - Consultation des avantages et redemption.
  - Consultation des evenements et details.
  - Historique des taps et vue "ma cle".
- Admin:
  - Auth admin uniquement.
  - Listing events et advantages.
  - Check-in manuel d'une cle sur un event.
- API:
  - Auth JWT.
  - Ownership stricte de la cle avant tap.
  - Crediter/debiter les Flammes via transactions tracees.
  - Une seule validation de check-in par user/event.

## Non-objectifs (a ne pas deriver en V1)
- Transformer le produit en reseau social complet.
- Construire un e-commerce complet.
- Ajouter une couche IA au coeur de l'experience utilisateur.
- Faire des refontes visuelles qui cassent l'identite actuelle.
- Ajouter des features "nice to have" qui retardent la boucle coeur.

## Invariants metier (ne pas casser)
- La monnaie interne est **Flammes**.
- Un tap n'est valide que pour une cle possedee par l'utilisateur.
- Une redemption doit toujours:
  - verifier le solde,
  - debiter le bon montant,
  - creer un code unique utilisable.
- Un check-in event doit toujours:
  - etre reserve aux admins,
  - attribuer les points de l'event,
  - etre idempotent par utilisateur+event.
- Toute attribution/retrait de Flammes doit laisser une trace transactionnelle.

## Invariants techniques (ne pas casser)
- Monorepo `apps/*`, `services/*`, `packages/*`.
- Contrats partages via `@marginal/shared` (schemas Zod).
- API de reference sous `/api`.
- Le service `services/api` reste le point d'entree runtime (API + assets web admin/mobile exportes).

## Realite actuelle a assumer
Certaines zones sont volontairement placeholders en V1:
- "Collections" dans le Hub mobile.
- "Reservation" et "Ajouter au wallet" sur detail event.
- "Community" (annoncee comme V1.1).
- Dashboard admin (KPI non relies).
- Boutons create event/advantage non implementes.

Ne pas sur-interpreter ces zones comme des priorites superieures a la boucle coeur.

## Principes UX/Brand
- Ton premium, direct, sans surcharge.
- Parcours courts, call-to-action clairs.
- Cohesion de marque: univers sombre + accent orange + vocabulaire "Flammes/cle/tap".
- Favoriser le francais produit (coherence copy ecrans/API messages).

## Checklist avant merge
1. Ce changement renforce-t-il la boucle cle NFC -> Flammes -> avantages ?
2. Reste-t-il coherent avec le scope V1 defini ici ?
3. Casse-t-il un invariant metier ou API ?
4. Ajoute-t-il de la complexite sans impact utilisateur clair ?
5. Si on coupe ce changement, la valeur coeur existe-t-elle toujours ?

Si une reponse est "non" ou "incertain", revoir la proposition avant merge.

## Priorite court terme
Stabiliser et fiabiliser la V1 existante avant extension fonctionnelle:
- qualite des flux critiques (auth, claim, tap, redemption, check-in),
- robustesse API/erreurs,
- coherence copy/encoding,
- tests de non-regression sur la boucle coeur.
