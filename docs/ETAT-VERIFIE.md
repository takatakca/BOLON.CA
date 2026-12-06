# État vérifié — Café Bolon (bolon.ca) — 2026-12-05

Point de départ pour le prochain travail. Chaque ligne dit d'où vient l'information.

## Dépôt (lu le 2026-12-05)
- Avant cette branche : 1 commit (`b1d80db`, fichier maître COMPANY-INFORMATION v3), 2 fichiers (`README.md`, `COMPANY-INFORMATION.md`). 0 issue, 0 PR, branche unique `main`.
- Le fichier maître `COMPANY-INFORMATION.md` est la source des données d'entreprise.

## Drive (lu le 2026-12-05, dossier « Café Bolon » et fiches annuaires)
- Fiche maître Café Bolon (2026-10-26/27) : emplacements Saint-Léonard et NDG actifs ; 3583 Sainte-Catherine E « en pause vs fermé » non tranché ; 6241 Léger fermé.
- Rapport Yelp (2026-11-14) : fiches Saint-Léonard et NDG à 91 %, menu 0/198 sur Yelp ; heures NDG réglées à 16 h–3 h (en désaccord avec le maître, voir `BLOCAGES.md` #2).
- Uber Eats nº 6 Bolon Saint-Léonard : menu reconstruit, 380 articles (2026-10-28). Uber nº 5 NDG : clos.
- DoorDash « Cafe Bolon » : 3 magasins inactifs (au 2026-10-26).
- Catalogue produits maître v3 : existe dans Drive, seule source des prix.

## Livré dans cette branche
- `data/brand.json` : données de la marque (une seule source pour le site), tirées du maître.
- `scripts/build.mjs` : génère `dist/` (HTML + JSON-LD schema.org) sans dépendance.
- `site/styles.css`, `Dockerfile` (nginx, pour Coolify), `test/build.test.mjs` (6 tests : téléphone, adresses, heures, année 2019, emplacement non publié absent, aucune trace de WordPress ou MongoDB).
- Vérifié : `npm test` → 6/6 réussis (2026-12-05).

## Pas vérifié
- Aucune page en ligne n'a été relue ; aucun déploiement. Le site actuel de bolon.ca n'a pas été rechargé aujourd'hui.

Voir `docs/BLOCAGES.md` pour les décisions de Matt et les suites.

Signé : Taktak
