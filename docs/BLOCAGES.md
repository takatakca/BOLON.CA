# Blocages et décisions requises — Café Bolon (bolon.ca)

Mis à jour : 2026-12-06 — Taktak. Chaque point dit ce qui bloque, ce qui a été fait en attendant, et qui décide.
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
| 7 | Remplacement du site en ligne | bolon.ca est aujourd'hui une boutique WooCommerce (WordPress), interdit par la règle « aucun WordPress ». | Nouveau site (clone de pppmtl) prêt dans ce dépôt (Coolify). **Rien déployé, aucun DNS touché.** | Donner le « oui » pour déployer sur Coolify et basculer bolon.ca. |

## Blocages techniques

| # | Sujet | Blocage | Prochaine étape |
|---|---|---|---|
| 8 | Logo | Aucun fichier de logo Café Bolon dans le dépôt ni dans Drive (recherche d'images « logo »/« Bolon » : rien de Café Bolon). Le logo PPP a été retiré ; le site affiche la marque en texte. | Matt fournit le fichier du logo (PNG/SVG) ; il sera placé dans `public/brand/` et branché dans `src/components/brand/ppp-logo.tsx`. |
| 9 | Photos | Les photos des pages `about`, `careers`, `franchise` viennent de la copie de PPP. Règle : vraies photos seulement. | Matt fournit les photos de Café Bolon. |
| 10 | Menu v3 vs Clover | 30 fiches v3 n'ont pas d'article Clover du même nom : sous-marins par format 7"/14" (16), promos emporter (3), brochettes (2), gâteau/cheesecake entier (2), extras (7). Elles ne peuvent pas être commandées en ligne tant qu'elles ne sont pas créées dans Clover (action externe : l'accord de Matt est requis). | Matt dit oui, puis création dans Clover. |
| 11 | Règles DUO / TRIO / COMBO | Déjà présentes comme groupes d'options Clover du dépôt : DUO « Breuvage » +2,50 $, TRIO « petite frite + breuvage » +5,00 $, COMBO « petite poutine + breuvage » +7,00 $, sur les plats principaux seulement (pas sur breuvages, desserts, extras, Trios nommés, Family Combos, promos). Le serveur recalcule le prix depuis l'inventaire Clover. Figé par `src/data/__tests__/duo-trio-combo.test.ts`. Reste à vérifier : les mêmes groupes existent dans le vrai compte Clover de Matt. | Matt confirme (LIVE). |
| 12 | Poutine Steak | v3 : succursale 7,56 $ / plateforme 10,80 $ (10,80 ÷ 1,2 = 9,00 $). Clover : 9,00 $. v3 lui-même la marque « à vérifier par Matt ». | Matt tranche le prix. |
| 13 | Commande, paiement, courriels, SMS | Code présent (Clover, Interac), non essayé en direct : pas d'accès confirmé aux clés LIVE ; aucun mode test. | Matt fournit/confirme les accès, puis vérification en direct. |
| 14 | Alerte fraude « appel en cours » | Le « paquet prêt 18/18 » n'a pas été retrouvé dans Drive. Texte non inventé. | Indiquer où est le texte. |
| 15 | Articles O'Œuf / Nutrition Shake | Ne vont pas sur le site Café Bolon. | Aucune. |
| 16 | Réseaux sociaux, Yelp, TripAdvisor, applications de livraison | Aucun lien confirmé pour Café Bolon : tous nuls dans `src/config/external-presence.ts` plutôt que d'afficher ceux de PPP. | Matt confirme chaque lien. |
| 17 | Base de données | PostgreSQL seulement (Coolify) ; les migrations sont dans `db/migrations`. Jamais appliquées d'ici. | Création de la base après le oui de Matt. |
| 18 | `tsc` et tests | Résolu : avec `bun install --frozen-lockfile`, `tsc` = 0 erreur, `vitest` = 286 réussis / 14 ignorés. L'ancien constat (45 erreurs, 2 échecs) venait d'une installation npm aux mauvaises versions. | Utiliser bun et `bun.lock`. |

## Ce qui n'a PAS été fait, volontairement

- Aucun achat. Aucun envoi externe (courriel, message, publication). Aucun changement sur Yelp, Google, DoorDash, Uber Eats, Clover.
- Aucun mode test. Aucun WordPress. Aucun MongoDB.

Signé : Taktak
