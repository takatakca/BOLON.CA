# Passation — Café Bolon (2026-12-09) — Taktak

**Mise à jour du 10 décembre.** Consulter en premier la [relève Café Bolon](RELEVE-2026-12-10-CAFE-BOLON.md) et le [rapprochement des 198 articles](RAPPROCHEMENT-CLOVER-2026-12-10.csv). Les notes ci-dessous décrivent la situation du 9 décembre.

## Reste bloqué (décision ou fourniture de Matt)
1. Logo officiel (aucun fichier dans le dépôt ni Drive) ; monogramme « CB » provisoire.
2. Vraies photos Café Bolon : tout le site (menu Clover, accueil, pages) montre « PHOTO À VENIR » ; déposer les photos dans `public/menu/clover/<id>-400.webp` et `-1200.webp` (pages about, careers, franchise, accueil, menu).
3. Création dans Clover des 30 articles v3 sans fiche (sous-marins 7"/14", promo emporter, brochettes, gâteaux entiers, extras) — action externe, oui de Matt requis.
4. DUO/TRIO/COMBO : présents dans les données Clover du dépôt avec les bons montants (test `duo-trio-combo.test.ts`). À confirmer seulement contre le vrai compte Clover.
5. Poutine Steak : v3 = 7,56 $ succursale / 10,80 $ plateforme (10,80 ÷ 1,2 = 9,00) ; Clover = 9,00 $.
6. Liens réseaux sociaux, Yelp, TripAdvisor, livraison, avis Google (tous nuls).
7. Accès LIVE (clés Clover, paiement, courriel/SMS), PostgreSQL sur Coolify, feu vert déploiement/DNS (bolon.ca est encore WooCommerce/WordPress).
8. Décisions anciennes : nom du dépôt ; Hochelaga ; courriel public (cafebolon.ca vs boloncafe.ca) ; code postal NDG (H3X 2B6 / H4B 2V5 / 6284 DoorDash) ; texte « alerte fraude » introuvable.

## Vérifié
build Vite, tsc 0 erreur, eslint 0 erreur, vitest 286/14 ignorés (bun, lockfile).
