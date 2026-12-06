# Déploiement — Café Bolon (bolon.ca)

Rien n'est déployé. Le déploiement attend le oui de Matt (décision 7 de `BLOCAGES.md`).

- Hébergement : Coolify, application construite depuis ce dépôt (`npm install`, `npx vite build`, sortie Nitro dans `.output/`).
- Base de données : PostgreSQL sur Coolify seulement ; migrations dans `db/migrations`. Variables : `DATABASE_URL`, `PPP_TENANT_ID` (défaut `bolon`).
- Clover, paiement, courriel, SMS : variables d'environnement LIVE fournies par Matt ; aucun mode test.
- DNS : bolon.ca pointe aujourd'hui vers l'ancien site WordPress ; le changement DNS est une action externe soumise à l'accord de Matt.
- Les anciennes notes de déploiement de pppmtl (hôte, uuid, workflow GitHub Actions) ne s'appliquent pas à cette marque et ont été retirées.
