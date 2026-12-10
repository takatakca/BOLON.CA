## Site

Clone de pppmtl.com (TanStack Start, React, Vite, Clover, PostgreSQL), aux couleurs, textes, menu et données de Café Bolon : accueil, menu, `/offers`, `/rewards`, commande, contact.

- Développement : `npm install`, `npm run dev`. Tests : `npx vitest run`. Build : `npx vite build`.
- Menu : prix du Catalogue maître v3 ; `node scripts/convert-menu-v3.mjs <catalogue-v3.md>` régénère `src/data/menu-v3.generated.json`. Le site facture le prix affiché (= prix Clover) ; les ×1,20 (livraison) et ×1,15 (ramassage DoorDash) valent seulement pour les fiches des plateformes (`COMPANY-INFORMATION.md` ligne 78) et ne sont jamais appliqués aux commandes du site.
- Déploiement : Coolify, PostgreSQL seulement ; voir [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Rien n'est déployé tant que Matt n'a pas dit oui.
- État vérifié : [docs/ETAT-VERIFIE.md](docs/ETAT-VERIFIE.md) · Décisions et blocages : [docs/BLOCAGES.md](docs/BLOCAGES.md)

Signé : Taktak
