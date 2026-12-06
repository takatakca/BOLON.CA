# État vérifié — Café Bolon (bolon.ca) — 2026-12-06

Chaque ligne dit ce qui a été **vérifié** (commande lancée) et ce qui ne l'a pas été.

## Méthode
Le code de `takatakca/pppmtl` (TanStack Start, React, Vite, Clover, PostgreSQL) a été copié tel quel dans ce dépôt, puis seuls la marque, le nom, les textes, le menu et les données ont été changés. L'ancien site statique a été retiré (il reste dans l'historique).

## Vérifié (2026-12-06)
- `npx vite build` : réussi.
- `npx tsc --noEmit` : 45 erreurs, le même nombre qu'avant tout changement de marque (erreurs de versions/typage venant de la copie, aucune ajoutée).
- `npx vitest run` : tous les tests passent sauf 2 dans `src/lib/mobile/__tests__/mobile-orders.test.ts` (`createServerFn(...).inputValidator is not a function`), échec déjà présent dans la copie de pppmtl avant mes changements.
- Marque par défaut : `bolon` ; le registre `BRANDS` ne contient que Café Bolon (les 17 autres marques, PPP et O'Crêpe compris, sont retirées). Un test refuse toute trace de 6284, Po Poulet, O'Crêpe, Hochelaga, pppmtl.
- Adresses : NDG 6280 av. Somerled (H3X 2B6), Saint-Léonard 5839 rue Jean-Talon E (H1S 1M4). Téléphone 450-999-4999. Heures 11 h–23 h aux deux cuisines (test).
- Prix : le menu Clover du dépôt (176 articles) est comparé au Catalogue maître v3 par `src/data/__tests__/menu-v3.test.ts` : tous les articles communs sont au prix « succursale » v3, sauf Poutine Steak (voir blocage 12).
- Canaux : `src/lib/pricing.ts` applique ramassage ×1,15 et livraison ×1,20 par unité (options incluses), au serveur (`priceCloverCart`) et sur la page de paiement ; test unitaire.
- Convertisseur de menu : `node scripts/convert-menu-v3.mjs <catalogue-v3.md>` produit `src/data/menu-v3.generated.json` (198 fiches, 6 où plateforme ≠ succursale ×1,20, listées par le script).
- « breuvage » remplace « boisson » dans les textes affichés (les identifiants d'articles gardent « boisson » pour ne pas casser les liens).
- CLEAN WATER et Cheesecake CHOCOLAT CHIPS retirés (v3).
- Numéro de commande : préfixe `BOL-`.

## Non vérifié / non fait
- Aucune page en ligne ouverte, aucun déploiement, aucun appel à Clover, au paiement ni aux courriels en direct (règle : LIVE seulement, accès non confirmé).
- Le site affiche encore des photos de la copie de pppmtl (menu Clover) ; les photos de pages `about`, `careers`, `franchise` sont celles de PPP et doivent être remplacées par de vraies photos Café Bolon.
- Analyse d'un site concurrent : pas encore faite.

Signé : Taktak
