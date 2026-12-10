# Déploiement — Café Bolon (bolon.ca)

Rien n'est déployé. Le déploiement attend le oui de Matt (décision 7 de `BLOCAGES.md`).

- Hébergement : Coolify, application construite depuis ce dépôt (`npm install`, `npx vite build`, sortie Nitro dans `.output/`).
- Base de données : PostgreSQL sur Coolify seulement ; migrations dans `db/migrations`. Variables : `DATABASE_URL`, `PPP_TENANT_ID` (défaut `bolon`).
- Clover, paiement, courriel, SMS : variables d'environnement LIVE fournies par Matt ; aucun mode test.
- DNS : bolon.ca pointe aujourd'hui vers l'ancien site WordPress ; le changement DNS est une action externe soumise à l'accord de Matt.
- Les anciennes notes de déploiement de pppmtl (hôte, uuid, workflow GitHub Actions) ne s'appliquent pas à cette marque et ont été retirées.

## Constat bolon.ca (2026-12-10, lecture de la page d'accueil)
La page en ligne affiche « Café et cuisine équatorienne », le téléphone 514-458-4587, NDG H4B 2V5 et Saint-Léonard H1S 1M4, avec commande Clover. Ce n'est pas ce dépôt. La plateforme exacte (WordPress ou autre) n'a pas pu être confirmée. Écarts à trancher par Matt avant de remplacer le site : téléphone (450-999-4999 demandé), code postal NDG, et « équatorienne » contre le texte « latino-américain » du clone. Coolify : aucun accès ici, état non vérifié.
