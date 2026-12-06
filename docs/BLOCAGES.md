# Blocages et décisions requises — Café Bolon (bolon.ca)

Mis à jour : 2026-12-05 — Taktak. Chaque point dit ce qui bloque, ce qui a été fait en attendant, et qui décide.
Règle du maître : en cas de conflit de données, on ne tranche pas en silence — Matt décide.

## Décisions de Matt requises

| # | Sujet | Conflit constaté | Fait en attendant | Décision requise |
|---|---|---|---|---|
| 1 | Nom du dépôt | La consigne dit `takatakca/BOLON`. Ce dépôt n'existe pas ou n'est pas accessible. Seul `takatakca/BOLON.CA` existe. | Travail fait dans `BOLON.CA`. | Confirmer que c'est le bon dépôt. |
| 2 | Heures NDG (6280 av. Somerled) | Maître v3 : Café Bolon NDG = **11:00–23:00** (l'exception 16:00–3:00 vaut pour PPP NDG seulement). Mais la fiche annuaire Drive (2026-10-11), la fiche Yelp (rapport 2026-11-14 : changée de 11 h–23 h à **16 h–3 h**) et DoorDash (4 pm–2:40 am) disent autre chose. | Le site suit le maître (11 h–23 h). | Confirmer 11–23. Si oui, **corriger Yelp NDG** (il semble que l'exception PPP y ait été appliquée par erreur) et DoorDash. |
| 3 | Hochelaga (3583 rue Sainte-Catherine E) | Fiche maître Drive : « en pause » ou « fermé » ? Non tranché. Le maître v3 la liste comme emplacement. Aucune heure confirmée (la fiche annuaire dit de laisser les heures vides). | Emplacement **non publié** sur le site (`publish: false` dans `data/brand.json`). | Dire : en pause, fermé ou ouvert. |
| 4 | Heures Saint-Léonard | Fiche annuaire Drive : 10:00–23:00. Maître v3 et Yelp : 11:00–23:00. | Site : 11 h–23 h (maître). | Aucune si le maître est bon ; la fiche annuaire est à corriger. |
| 5 | Courriel public | Maître : officiel `cafebolon.ca@gmail.com` « à créer/connecter ». Compte réellement connecté : `boloncafe.ca@gmail.com` (+ `bolon.ca@gmail.com` en attente d'octroi). | Aucun courriel affiché sur le site. | Dire lequel afficher, une fois le compte créé. |
| 6 | Adresse/code postal NDG | Maître : 6280, H3X 2B6. Yelp NDG : H4B 2V5. DoorDash : 6284. | Site : 6280, H3X 2B6. | Confirmer ; corriger Yelp et DoorDash si besoin. |
| 7 | Remplacement du site en ligne | bolon.ca est aujourd'hui une boutique WooCommerce (WordPress), interdit par la règle « aucun WordPress ». | Nouveau site statique prêt dans ce dépôt (`Dockerfile`, Coolify). **Rien déployé, aucun DNS touché.** | Donner le « oui » pour déployer sur Coolify et basculer bolon.ca. |

## Blocages techniques

| # | Sujet | Blocage | Prochaine étape |
|---|---|---|---|
| 8 | Menu | Le « Catalogue produits maître v3.md » (Drive, ~125 Ko) est la seule source de prix. La connexion Drive ne peut pas l'écrire dans le dépôt, et recopier ~200 articles à la main risquerait des erreurs de prix. **Aucun prix inventé.** | Déposer le fichier dans `data/source/` (export Drive) ; écrire alors le convertisseur vers `data/menu.json` + page menu. |
| 9 | Alerte fraude « appel en cours » | Le « paquet prêt 18/18 » n'a pas été retrouvé dans Drive (la recherche ne renvoie qu'une image d'avis sur un faux appel de l'impôt). Texte non inventé. | Indiquer où est le texte, ou le fournir. |
| 10 | Commande en ligne / paiement | Non construit : paiement = Clover, en mode LIVE seulement, et aucune intégration sans accès confirmé. | À planifier après le point 8. |
| 11 | Articles O'Œuf / Nutrition Shake | L'ancien site mélangeait ces articles avec Café Bolon (feuille Clover du 2026-12-05). | Ne pas les mettre sur le site Café Bolon ; ils vont sur le site de leur marque. |

## Ce qui n'a PAS été fait, volontairement

- Aucun achat. Aucun envoi externe (courriel, message, publication). Aucun changement sur Yelp, Google, DoorDash, Uber Eats, Clover.
- Aucun mode test. Aucun WordPress. Aucune base de données (si une devient nécessaire : PostgreSQL sur Coolify seulement).

Signé : Taktak
