# Café Bolon — relève du 10 décembre 2026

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
- **Clover en lecture publique.** 179 identifiants lus chez On2GO.ca. Les 176 identifiants du snapshot du dépôt figurent tous dans la vitrine Clover au même prix. Sur les 198 fiches du maître, 168 rapprochements par libellé normalisé et trois par libellé promotionnel et prix. Parmi les 171 correspondances, 170 prix concordent. Poutine Steak vaut 7,56 $ au maître et 9,00 $ dans Clover. Les 27 autres fiches demandent un rapprochement manuel des variantes ou extras. Ces chiffres portent sur le marchand commun On2GO.ca et ne constituent pas un rattachement à Café Bolon.
- Promotions en lecture publique : pizza large 14 po, 696VG01EBK32A, 16,99 $ ; Repas familial, MWN740SNJ96GG, 40,99 $ ; Super familial, ZR8WS5W7FT1NA, 59,99 $. Ne pas recréer ces fiches sur ce marchand. Voir docs/RAPPROCHEMENT-CLOVER-2026-12-10.csv.

## Prochaine reprise

1. Ouvrir l’hébergement MochaHost de bolon.ca avec Matt. L’espace client demandait un identifiant et un mot de passe. Le cPanel documenté est bolonca, racine public_html. Vérifier la racine de ce domaine et sauvegarder les fichiers actuels hors du répertoire public. Comparer l’empreinte chez l’hébergeur à celle de l’accueil audité. Intégrer les modifications intermédiaires si le contenu a changé.
2. Déposer d’abord les ressources, CSS, JS, robots, sitemap et les deux entrées de menu, puis remplacer index.html en dernier. Relire le domaine depuis une connexion neuve. Vérifier le téléphone affiché et les liens tel, le chargement des deux photos et du logo, 198 fiches, les deux alias et les liens par cuisine, les dimensions mobiles et le consentement. Restaurer les fichiers sauvegardés si la vérification échoue.
3. Confirmer avec Matt l’adresse de collecte NDG et le rattachement Clover, l’URL de commande active de Saint-Léonard, le prix de Poutine Steak, les 27 correspondances, les photos autorisées par article et les divergences d’horaires, de code postal et de courriel décrites dans docs/BLOCAGES.md. Identifier l’application et le SHA déployé avant la bascule de la PR. Certifier ensuite les intégrations PostgreSQL, les canaux de notification, la réception des formulaires et les parcours de commande dans les limites du mandat.
4. Les notes Drive d’octobre mentionnent un octroi Gmail et une invitation gestionnaire en attente. La recherche des messages récents de la marque n’a pas identifié de nouvelle approbation propre à ce projet. Aucune approbation actionnée. Avis « TERMINÉ — Café Bolon » non envoyé pour cette reprise.

## Sources

- Site : https://bolon.ca/
- PR : https://github.com/takatakca/BOLON.CA/pull/1
- Journal Drive : https://docs.google.com/document/d/1gCJzY_W-Y157tmDaHqFtR9rgh-NA3A9YYOm1D68C1AA/edit
- Canva : https://www.canva.com/design/DAFm5Wvy6jQ/view
- Clover : https://6280.cloveronline.com/
- Uber NDG : https://www.ubereats.com/ca/store/bolon-cafe-ndg/jZEaAyR8U6KS2lk4CPM1kg
- Concurrent : https://www.restomontreal.ca/resto/che-churro-montreal/5893/fr/
