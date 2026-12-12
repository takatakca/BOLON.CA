# Café Bolon — relève du 10 décembre 2026

## Publication de bolon.ca — contrôle du 12 décembre 2026

**Suspendre la copie du ZIP MochaHost.** À 11 h 42 HNE, les deux hôtes HTTPS ont renvoyé `service=bmbd`, `commit=2d547be0f50e200a4da926d0d208ee5696ef772a` sur `/healthz`. La note Drive du 11 décembre indique un service partagé sur Coolify. La cible réelle doit être confirmée dans la configuration d’hébergement. La procédure MochaHost du 10 décembre ci-dessous est historique.

L’accueil affiche le 450-999-4999 et 193 articles. Le menu présente 193 libellés distincts en cartes et trois promotions par téléphone, en plus des répétitions de la section populaire. Le ZIP statique contient 198 fiches. Les deux catalogues ne sont pas interchangeables. Les 11 URL du sitemap public répondent 200. Des écarts de marque persistent dans les titres des trois pages d’emplacement, la consigne « Appelez BMBD NDG » du menu et les documents de confidentialité et de suppression de données. Le chemin historique /meal-listing/ passe par une 307 vers /meal-listing puis échoue en 404.

### Liste de contrôle pour Matt et l’opérateur

1. **Identifier la cible.** Dans Coolify, relever en lecture seule l’application qui porte `bolon.ca` et `www.bolon.ca`, son dépôt, sa branche, sa révision, son image et les règles du proxy pour ces deux noms. Vérifier la correspondance avec les deux réponses /healthz. Conserver les valeurs opérationnelles privées. Si le domaine relève d’un service partagé, isoler chaque changement aux deux hôtes Bolon.
2. **Choisir la portée.** Pour rétablir seulement le lien historique, faire préparer sur la cible active une redirection permanente de `^/meal-listing/?$` vers `/menu` sur le même hôte, en conservant les paramètres utiles. Faire corriger les textes et les pages légales de Bolon sur la cible active. La PR nº 1 de BOLON.CA contient déjà la redirection dans son propre serveur. Sa fusion seule ne prouve aucune mise à jour du service partagé.
3. **Avant un remplacement complet**, valider avec Matt la source du catalogue, les écarts de prix, de canal et d’adresse de collecte, les deux succursales et les contenus approuvés. Vérifier que la future cible conserve les parcours requis, les documents légaux, le sitemap et le consentement. En cas de bascule vers l’application autonome, valider séparément PostgreSQL, la restauration, les notifications et les intégrations autorisées. Obtenir le feu vert de Matt sur la cible et la révision exactes.
4. **Sauvegarder.** Relever la configuration de routage, le dernier déploiement fonctionnel, l’image réutilisable et les réponses de référence sur les deux domaines. Préparer la restauration avant de publier. Vérifier que les contrôles CI portent sur la révision choisie. Si la cible ou son contenu a changé, refaire la comparaison avant de continuer.
5. **Publier sur la cible approuvée.** Pour le correctif limité, appliquer la règle aux deux hôtes Bolon uniquement. Pour une bascule applicative, vérifier d’abord la version sur un accès de prévisualisation, puis rattacher les deux hôtes à la cible validée. Conserver les autres domaines du service partagé.
6. **Vérifier depuis une connexion neuve.** Sur les deux hôtes, vérifier le certificat sans avertissement, la redirection HTTP vers HTTPS, l’accueil et /menu en 200. /menu/ doit aboutir à /menu. /meal-listing et /meal-listing/ doivent aboutir au menu en 200 après redirection permanente du chemin historique. Vérifier le service et le SHA attendus sur /healthz, robots.txt, toutes les URL de sitemap.xml, les titres des emplacements et les deux pages légales. À 375 et 1440 px, confirmer téléphone, catalogue approuvé, promotions, destinations par cuisine, consentement et retrait. Sans passer de commande, vérifier qu’une sélection de Saint-Léonard persiste après rechargement et ne propose aucun lien Uber ni commande directe de NDG.
7. **Revenir en arrière en cas d’échec.** Rétablir la règle, le routage ou l’image sauvegardée selon le changement effectué. Relire les deux hôtes et consigner l’heure, les URL, les codes et les révisions avant et après dans GitHub et Drive.

**Cas distinct d’un retour expressément autorisé à la vitrine statique.** Vérifier dans cPanel la racine effective de bolon.ca et des deux noms, puis sauvegarder hors du répertoire public les fichiers à remplacer et l’inventaire des fichiers absents. Vérifier le ZIP du 10 décembre (57 432 octets, SHA-256 `7a220cefb2e60fa11eb025bc888dd19fdd46cf9276f0b0999dbfe1ebad44cf5b`). Examiner les 11 fichiers hors racine. Ce paquet n’inclut ni serveur /healthz ni pages légales, et son sitemap se limite à l’accueil. Réconcilier ces écarts et le catalogue avant toute autorisation de retour au statique. Si une version mise à jour est approuvée, vérifier sa nouvelle empreinte, publier les ressources puis les deux alias et le fichier index.html en dernier. Les deux alias statiques utilisent un rafraîchissement HTML vers /#menu. Au moindre écart, restaurer les fichiers précédents et retirer seulement les ajouts identifiés lors de la sauvegarde.

---

## Historique du 10 décembre

**Statut ouvert.** Le domaine sert une vitrine HTML statique. La PR nº 1 contient l’application TanStack destinée à la relève. Le SHA applicatif de production reste inconnu. Le numéro demandé pour le client est le 450-999-4999.

## Vérifications de la vitrine et des destinations

- Les variantes HTTP, HTTPS et www aboutissent à l’accueil. Le HTML de référence fait 68 101 octets. SHA-256 de référence : `01b33d3f90aa487db57083530ebe6176fa2133ba3cbcf695a58feede5101e9ff`. Le menu contient 198 fiches et 19 catégories. Le navigateur a chargé les trois images de la galerie.
- Le bouton d’appel et les métadonnées publient le 514-458-4587. Le site associe aux deux cuisines le même lien Clover. Son menu public affiche le marchand On2GO.ca et l’adresse **6284 avenue Somerled**. Les dossiers de Café Bolon indiquent **6280 avenue Somerled**. Le téléphone du groupe permet de demander le bon point de ramassage. Le fichier de configuration de la PR accepte un lien Clover de ramassage vérifié via VITE_CLOVER_ONLINE_ORDERING_URL.
- La fiche Uber NDG affiche Bolon Café (NDG), 6280 avenue Somerled. Le bouton Uber Saint-Léonard renvoie HTTP 410. La note marchande Drive d’octobre identifie le 5839 Jean-Talon Est pour ce magasin. Un libellé marchand historique ne suffit pas pour réactiver le bouton. Le magasin DoorDash 30831269 a une fiche publique, mais le dossier le marque inactif. Aucun canal incertain ajouté.
- Les chemins /meal-listing/, /menu, /robots.txt, /sitemap.xml et /healthz ont répondu 404. Le lien historique Yelp Saint-Léonard vise /meal-listing/. L’accueil public ne contient aucun formulaire HTML.
- Le paquet Drive d’octobre diffère de la page servie sur huit prix, le téléphone et le code postal NDG. Le correctif part du HTML public. Les 198 fiches et leurs prix affichés correspondent au catalogue v3. Les 198 blocs produits ont été conservés à l’identique.
- Sur les trois photos du site officiel, le gobelet porte le logo PPP. Le café glacé et les macarons ont été contrôlés visuellement et optimisés en WebP. Page 1 du design Canva « bolon cafe », DAFm5Wvy6jQ, logo Café Bolón, tasse et cercle rouge. Le visuel web a été dérivé de l’aperçu Canva de 420 × 477 px. Aucun original vectoriel certifié.
- Che Churro NDG, 6543 avenue Somerled, sert de comparaison. Sa page de commande identifie le magasin et présente des catégories de spécialités. Le candidat Bolon distingue les destinations par cuisine et rend les catégories du menu accessibles au clavier. La parité commerciale complète reste à vérifier.

## Correctifs préparés

- **Vitrine actuelle.** Le répertoire deploy/mochahost contient les fichiers HTML, CSS et JavaScript à servir à la racine du site. Inclure également public/favicon.png et public/brand/* à la racine du paquet, aux chemins favicon.png et brand/*. Navigation clavier, mise en page pour petits écrans, photos légères, téléphone et destinations par cuisine, consentement Meta désactivé par défaut et révocable, canonique, sitemap, robots et anciens chemins de menu. Le correctif conserve la langue française de la vitrine.
- **Application sur la PR nº 1.** Logo, favicon et icône d’application, métadonnées, illustrations et catalogues. Les 336 fichiers WebP de substitution se ramenaient à deux empreintes. Les cartes de produits sans photo vérifiée affichent leur contenu textuel. Le logo et les deux photos éditoriales n’attestent aucune photo individuelle de produit. Les pages Carrières et Franchise donnent le vrai numéro de contact au lieu de confirmer des demandes qui ne partaient jamais. Les modules d’inscription marketing dépourvus de persistance ne collectent plus de coordonnées. Correction de la mise en forme qui faisait échouer le lint de la CI 48589905192.
- **Clover en lecture publique.** 179 identifiants lus chez On2GO.ca. Les 176 identifiants du snapshot du dépôt figurent tous dans la vitrine Clover au même prix. Sur les 198 fiches du maître, 189 ont une correspondance publique et 187 de leurs prix concordent. Les preuves comprennent 168 libellés normalisés, trois promotions, 16 formats de sous-marins et deux sélections de gâteaux entiers. Neuf fiches restent ouvertes, soit deux brochettes et sept extras ou substitutions. Le CSV donne les identifiants par ligne. Le rattachement du marchand commun à la marque reste à confirmer.
- Les huit sous-marins proposent chacun les formats 7 et 14 po. Le prix de base et le supplément pour la taille donnent le prix v3 pour les 16 formats. Chacune des huit pages propose DUO à +2,50 $, TRIO à +5,00 $ et COMBO à +7,00 $.
- Huit gâteaux ont une option entière à 58,95 $ (7,99 + 50,96), conforme au maître. Quatre cheesecakes affichent l’option entière à 66,58 $ (8,25 + 58,33), contre 60,00 $ au maître. Poutine Steak affiche 9,00 $ chez Clover contre 7,56 $ au maître. Les prix de la vitrine ont été conservés.
- Promotions en lecture publique : pizza large 14 po, 696VG01EBK32A, 16,99 $ ; Repas familial, MWN740SNJ96GG, 40,99 $ ; Super familial, ZR8WS5W7FT1NA, 59,99 $. Ne pas recréer ces fiches sur ce marchand. Voir docs/RAPPROCHEMENT-CLOVER-2026-12-10.csv.

## Validation avant publication sur le domaine

- L’archive [Café Bolon — correctif MochaHost](https://drive.google.com/file/d/1AmEfQF-Xajh0gd0dvyLZ1uoz8WVaTfjc/view) contient 11 fichiers et pèse 57 432 octets. Une seconde lecture du téléchargement confirme le SHA-256 `7a220cefb2e60fa11eb025bc888dd19fdd46cf9276f0b0999dbfe1ebad44cf5b`. Les deux photos pèsent ensemble 30 554 octets contre 372 843 octets avant optimisation.
- Chromium local à 320, 375, 768 et 1440 px. Les 198 articles et 19 catégories sont présents, les ancres et images fonctionnent, aucune largeur ne déborde. Axe ne relève aucune violation sur l’accueil testé à 320 et 1440 px pour les règles WCAG 2/2.1 A et AA appliquées. Le refus initial du traceur et son activation puis retrait ont été testés sur le candidat.
- La [CI du premier correctif](https://github.com/takatakca/BOLON.CA/actions/runs/48658574675) a réussi, y compris les 14 tests d’intégration PostgreSQL. La révision suivante corrige l’identité du service de santé et les paramètres d’exemple, ajoute la redirection applicative de l’ancien menu et protège la liste des photos. En local, le service de santé répond 200 avec le nom bolon. La route historique applicative redirige vers /menu.
- Le courriel final et la mise en ligne attendent toujours la vérification du domaine. La PR reste en brouillon.

## Prochaine reprise

1. Ouvrir l’hébergement MochaHost de bolon.ca avec Matt. L’espace client demandait un identifiant et un mot de passe. Le cPanel documenté est bolonca, racine public_html. Vérifier la racine de ce domaine et sauvegarder les fichiers actuels hors du répertoire public. Comparer l’empreinte chez l’hébergeur à celle de l’accueil audité. Intégrer les modifications intermédiaires si le contenu a changé.
2. Déposer d’abord les ressources, CSS, JS, robots, sitemap et les deux entrées de menu, puis remplacer index.html en dernier. Relire le domaine depuis une connexion neuve. Vérifier le téléphone affiché et les liens tel, le chargement des deux photos et du logo, 198 fiches, les deux alias et les liens par cuisine, les dimensions mobiles et le consentement. Restaurer les fichiers sauvegardés si la vérification échoue.
3. Confirmer avec Matt l’adresse de collecte NDG et le rattachement Clover, l’URL de commande active de Saint-Léonard, les prix de la Poutine Steak et du cheesecake entier, les neuf fiches ouvertes, les photos autorisées par article et les divergences d’horaires, de code postal et de courriel décrites dans docs/BLOCAGES.md. Identifier l’application et le SHA déployé avant la bascule de la PR. Certifier ensuite les intégrations PostgreSQL, les canaux de notification, la réception des formulaires et les parcours de commande dans les limites du mandat.
4. Les notes Drive d’octobre mentionnent un octroi Gmail et une invitation gestionnaire en attente. La recherche des messages récents de la marque n’a pas identifié de nouvelle approbation propre à ce projet. Aucune approbation actionnée. Avis « TERMINÉ — Café Bolon » non envoyé pour cette reprise.

## Sources

- Site : https://bolon.ca/
- PR : https://github.com/takatakca/BOLON.CA/pull/1
- Journal Drive : https://docs.google.com/document/d/1gCJzY_W-Y157tmDaHqFtR9rgh-NA3A9YYOm1D68C1AA/edit
- Canva : https://www.canva.com/design/DAFm5Wvy6jQ/view
- Clover : https://6280.cloveronline.com/
- Uber NDG : https://www.ubereats.com/ca/store/bolon-cafe-ndg/jZEaAyR8U6KS2lk4CPM1kg
- Concurrent : https://www.restomontreal.ca/resto/che-churro-montreal/5893/fr/

## Sélection d’une cuisine dans l’application

Le paiement en ligne dispose uniquement du catalogue de commande NDG. Le sélecteur distingue maintenant la succursale consultée de la disponibilité de la commande. Une sélection de Saint-Léonard, y compris une sélection enregistrée auparavant, garde le numéro du restaurant et écarte les boutons de commande NDG. La fiche et le menu mobile utilisent les destinations de la cuisine sélectionnée. Le paiement devient accessible de nouveau quand le client choisit une succursale qui prend les commandes en ligne. La confirmation du marchand, des adresses et de la publication reste à obtenir auprès de Matt.


---

## Actualisation de reprise — 10 décembre 2026, 17 h 23 HNE (Toronto)

### Dépôt, PR et CI
- Dépôt confirmé : `takatakca/BOLON.CA`. La branche `main` est toujours à `48de9bd48bea1d829f9860b0de88e8c2737dac58`.
- La PR nº 1 reste ouverte, en brouillon et non fusionnée. Branche candidate : `taktak/site-statique-sans-wordpress`, HEAD contrôlé : `249e20d6ebfe6eee8435dae7ffd2e0af40c88c36`. La PR comprend 11 commits, 438 fichiers modifiés.
- CI de ce HEAD : exécution [48661451785](https://github.com/takatakca/BOLON.CA/actions/runs/48661451785), terminée avec succès. Les deux jobs réussissent : « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation ». Vérification effectuée directement sur le SHA de la tête de PR.
- `main` n'est pas protégée; les vérifications obligatoires ne sont pas activées. Le succès CI porte sur le candidat, pas sur le site publié ni sur les intégrations LIVE.
- Les notes de référence trouvées sont `COMPANY-INFORMATION.md`, `docs/AUDIT-2026-12-05.md` (main), `docs/AGENT_HANDOFF.md`, `docs/ETAT-VERIFIE.md`, `docs/BLOCAGES.md`, `docs/DEPLOYMENT.md`, `docs/ANALYSE-CONCURRENT.md` et la présente relève. Aucun fichier distinct `PROJECT_STATUS`, `JOURNAL-AGENTS` ou `TASK_QUEUE` n'apparaît dans l'arborescence de la branche candidate.

### Vérification publique de bolon.ca
- La page d'accueil publique a été relue le 10 décembre. Le titre et l'introduction présentent « Café et cuisine équatorienne »; la page expose un catalogue très large (ailes/croquettes, poulet frit, pizzas, sous-marins, frites/poutines, pitas/wraps, salades, mexicain, pâtes, desserts et breuvages), organisé en 19 catégories selon la relève précédente.
- Les emplacements affichés sont NDG, 6280 av. Somerled, Montréal QC **H4B 2V5**, et Saint-Léonard, 5839 rue Jean-Talon E, **H1S 1M4**.
- Le téléphone principal publié est **514-458-4587**; WhatsApp pointe vers **450-999-4999**. Le maître d'entreprise indique le **450-999-4999** pour les restaurants et NDG **H3X 2B6**. Téléphone principal et code postal NDG demeurent donc des écarts publics non corrigés.
- Le menu Clover public mentionné dans la vérification précédente identifie le marchand On2GO.ca et affiche 6284 avenue Somerled, alors que l'adresse de marque attendue est 6280. Le rattachement marchand / adresse de collecte reste à confirmer.
- La page publique est lisible, mais le SHA de production demeure inconnu et aucun élément ne prouve que le candidat de la PR y est déployé. Les erreurs de lecture des chemins secondaires lors de cette reprise ne constituent pas une preuve de code HTTP; les 404 consignés dans le relevé précédent ne sont donc pas réaffirmés ici.
- Le dernier contrôle documenté signalait aussi un lien Uber Eats Saint-Léonard en HTTP 410. Il n'a pas été réactivé, ni remplacé par une URL non vérifiée.

### Benchmark concurrent actualisé — Che Churro, NDG
- Le site officiel a maintenant été retrouvé et relu : [chechurro.com](https://www.chechurro.com/). Il annonce une pâtisserie familiale argentine depuis 2009, les churros, et la vente de churros surgelés en gros aux restaurants/cafétérias. Il affiche 6543 Somerled Avenue, Montréal QC H4V 1S7, 514-303-8316 et des heures de 11 h à 19 h tous les jours.
- La fiche [Uber Eats](https://www.ubereats.com/ca/store/patisserie-che-churro/xO-4VqRpTVm94AnqUBIa5g) affiche une note de 4,8 avec 410+ évaluations; son instantané de menu montre notamment des churros fourrés à 2,50 $ et plusieurs empanadas à 5,25 $. Ce sont des prix de plateforme, pas nécessairement ceux du ramassage. Les heures du canal Uber varient de celles du site officiel.
- Positionnement observé : Che Churro est plus spécialisé et rend son produit vedette, son histoire, son téléphone et ses heures immédiatement visibles; la vitrine Bolon présente un catalogue beaucoup plus large et deux cuisines, mais son identité publique mélange une promesse équatorienne et des catégories de repas très diverses. La visibilité d'avis de Che Churro est plus explicite.
- Avantage concurrentiel exploitable sans inventer de faits : clarifier l'identité Bolon et les spécialités réellement prioritaires; publier seulement des photos authentiques; afficher les heures confirmées et un téléphone cohérent; rendre les avis officiels accessibles après confirmation. Ne pas copier l'offre de churros ou les arguments de fraîcheur/sur place sans confirmation de Matt.

### Blocages restants — aucun déploiement autorisé
1. **Hébergement et publication :** le dossier exige toujours l'accord de Matt pour remplacer la vitrine. Aucun accès MochaHost/cPanel ni Coolify n'a été obtenu pendant cette reprise. Le cPanel documenté est `bolonca/public_html`; l'accès nécessite une authentification. Aucun changement DNS ou fichier public n'a été fait.
2. **Architecture :** le paquet `deploy/mochahost` est une vitrine HTML statique. La documentation Clover précise qu'un hébergement statique partagé ne peut pas exécuter les fonctions serveur, protéger les clés, recevoir le webhook Clover ou traiter les commandes. Le véritable parcours applicatif exige Coolify/Node et PostgreSQL, plus les variables LIVE. Déposer seulement le paquet statique ne permettrait donc pas d'affirmer que la commande en ligne complète est LIVE.
3. **Décisions de marque :** confirmer téléphone principal, code postal et horaires NDG (maître 11 h–23 h, contre fiches tierces/Drive indiquant 16 h–3 h), statut Hochelaga, courriel public et canaux sociaux/avis. Aucune donnée contradictoire n'a été changée.
4. **Commerce / Clover :** confirmer le marchand et l'adresse de ramassage; arbitrer Poutine Steak (7,56 $ maître contre 9,00 $ Clover) et cheesecake entier (60,00 $ maître contre 66,58 $ Clover); rapprocher les neuf fiches restantes (deux brochettes, sept extras/substitutions). Le catalogue public ne prouve pas que le compte LIVE de Matt possède les mêmes groupes DUO/TRIO/COMBO. Aucune fiche ni aucun prix marchand n'a été modifié.
5. **Visuels :** le candidat utilise le logo dérivé d'un aperçu Canva, pas un original vectoriel certifié. Les deux photos éditoriales vérifiées ne certifient pas les photos individuelles du catalogue. Les visuels non vérifiés doivent rester absents ou en remplacement textuel; ne pas inventer de photos de produits.

### Accès et actions
- Le connecteur Google Drive n'est pas disponible dans cette session; les liens Drive contenus dans les anciennes notes n'ont pas été ouverts ici.
- Aucun achat, paiement, essai, signature, commande réelle, accès aux secrets, changement de compte, suppression, DNS, déploiement, publication ou message externe n'a été effectué.
- Le courriel `takatak@muse.ai`, sujet exact **« TERMINÉ — BOLON.CA »**, reste un brouillon à préparer seulement; il n'est pas envoyé et ne doit pas être présenté comme une confirmation de fin.

**Conclusion de cette reprise :** code candidat CI vert; vitrine publique encore distincte; intégrations et déploiement non prouvés. Statut maintenu **OUVERT — NON LIVE À 100 %**. Le blocage immédiat est l'autorisation et l'accès opérateur de Matt, ainsi que les confirmations de marque et de marchand énumérées ci-dessus.
