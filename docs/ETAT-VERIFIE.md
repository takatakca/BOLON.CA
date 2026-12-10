# État vérifié — Café Bolon (bolon.ca) — 2026-12-10

Chaque ligne dit ce qui a été **vérifié** (commande lancée) et ce qui ne l'a pas été.

## Méthode
Le code de `takatakca/pppmtl` (TanStack Start, React, Vite, Clover, PostgreSQL) a été copié tel quel dans ce dépôt, puis seuls la marque, le nom, les textes, le menu et les données ont été changés. L'ancien site statique a été retiré (il reste dans l'historique).

## Vérifié (2026-12-10)
- `npx vite build` : réussi.
- `npx tsc --noEmit` : 0 erreur (installation `bun install --frozen-lockfile`).
- `npx vitest run` : 286 réussis, 14 ignorés, 0 échec. `npx eslint src --quiet` : 0 erreur.
- Marque par défaut : `bolon` ; le registre `BRANDS` ne contient que Café Bolon (les 17 autres marques, PPP et O'Crêpe compris, sont retirées). Un test refuse toute trace de 6284, Po Poulet, O'Crêpe, Hochelaga, pppmtl.
- Adresses : NDG 6280 av. Somerled (H3X 2B6), Saint-Léonard 5839 rue Jean-Talon E (H1S 1M4). Téléphone 450-999-4999. Heures 11 h–23 h aux deux cuisines (test).
- Prix : le menu Clover du dépôt (176 articles) est comparé au Catalogue maître v3 par `src/data/__tests__/menu-v3.test.ts` : tous les articles communs sont au prix « succursale » v3, sauf Poutine Steak (voir blocage 12).
- DUO +2,50 $ / TRIO +5 $ / COMBO +7 $ : déjà dans les données Clover du dépôt, plats principaux seulement ; test ajouté (6 vérifications).
- Prix du site : le site facture le prix affiché = prix Clover. Les ×1,20 / ×1,15 sont des prix de plateformes seulement (`COMPANY-INFORMATION.md` ligne 78) ; `src/lib/pricing.ts` n'en garde que les constantes. Matt peut inverser cette décision.
- Convertisseur de menu : `node scripts/convert-menu-v3.mjs <catalogue-v3.md>` produit `src/data/menu-v3.generated.json` (198 fiches, 6 où plateforme ≠ succursale ×1,20, listées par le script).
- « breuvage » remplace « boisson » dans les textes affichés (les identifiants d'articles gardent « boisson » pour ne pas casser les liens).
- CLEAN WATER et Cheesecake CHOCOLAT CHIPS retirés (v3).
- Numéro de commande : préfixe `BOL-`.

## Non vérifié / non fait
- Aucune page en ligne ouverte, aucun déploiement, aucun appel à Clover, au paiement ni aux courriels en direct (règle : LIVE seulement, accès non confirmé).
- Les photos d'origine PPP dans `src/assets` sont remplacées par un visuel « PHOTO À VENIR » ; le logo est un monogramme provisoire « CB » (icône, favicon) en attendant le logo officiel. `assetlinks.json` (appli Android PPP) retiré. Les photos du menu Clover n'ont pas été examinées une à une.
- Pages ouvertes le 2026-12-10 avec `npx vite dev` (le build Nitro ne démarre pas seul ici) : `/`, `/menu`, `/offers`, `/rewards`, `/order`, `/contact`, `/about`, `/locations`, `/checkout` répondent 200 ; aucune trace de pppmtl, pizzeria, 514-, 6284 ni « boisson » dans le HTML. Captures vues : accueil, contact (6280 Somerled H3X 2B6, (450) 999-4999, logo texte « CAFÉ BOLON »), offres (aucun rabais publié, page vide honnête).
- Constats visuels à décider par Matt : le titre et la description du site disent « Pizza, Chicken & Poutine / rotisserie chicken, shawarma » et l'accueil dit « Poulet · pizza · poutine » (ça suit le menu Clover du dépôt), alors que `brands.ts` décrit une cuisine latino-américaine ; les photos du menu Clover (poulet frit Pepsi, sous-marin) venaient de la copie : les 336 fichiers de `public/menu/clover/` (400 et 1200 px, 168 articles) sont remplacés par le visuel « PHOTO À VENIR » (2026-12-10). Les noms de fichiers sont gardés pour ne rien casser ; Matt remplace par les vraies photos de Café Bolon au même nom.
- Analyse concurrent : `docs/ANALYSE-CONCURRENT.md` (Che Churro NDG, à partir d'extraits de tiers seulement ; son site n'a pas été lu).

Signé : Taktak
