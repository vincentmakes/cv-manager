# Modification du contenu

## Profil / En-tête

Cliquez sur l'**icône de modification** dans la section d'en-tête. Vous pouvez définir :

- **Nom** et **Initiales** (affichés dans le cercle d'avatar si aucune photo n'est téléchargée)
- **Titre** (votre rôle/poste principal)
- **Sous-titre** (contexte supplémentaire, par ex. département ou spécialisation)
- **Biographie** (résumé professionnel — les sauts de ligne sont préservés)
- **Lieu**
- **E-mail**, **Téléphone**, **LinkedIn** (affichés sous forme de badges de contact)
- **Langues** (langues parlées, par ex. « Anglais, Français, Allemand » — affiché sous forme de badge avec une icône de globe)

## Texte en gras

Dans tous les champs de texte long — **Biographie**, **Résumé** et **Points forts** de l'expérience, **Description** de la formation, **Description** des projets, ainsi que les descriptions des sections personnalisées — vous pouvez mettre des mots en valeur en les entourant de deux astérisques.

- Tapez `**temps réel**` → affiché comme **temps réel**
- Fonctionne sur une même ligne ; un `**` sans `**` de fermeture reste affiché tel quel
- Rendu dans l'aperçu de l'admin, sur le site public et dans l'export PDF ATS (en véritable gras, pas en astérisques)
- L'export **texte brut ATS** et les méta-descriptions SEO suppriment les astérisques afin qu'elles n'apparaissent jamais dans les extraits de recherche ou les analyseurs ATS

!!! tip
    Utilisez le gras avec parcimonie — une ou deux expressions mises en valeur par puce attirent l'attention sur l'essentiel. Trop de gras dilue le signal.

## Photo de profil

Dans la boîte de dialogue de modification du profil, vous pouvez télécharger une photo de profil (JPEG, PNG ou WebP). L'image remplace le cercle d'initiales. Pour la supprimer, utilisez l'option de suppression dans la même boîte de dialogue.

## Badge « Open to Work »

Affichez un badge vert « Open to Work » sur votre CV public pour signaler votre disponibilité aux recruteurs :

1. Cliquez sur l'**icône de modification** dans l'en-tête pour ouvrir l'éditeur de profil
2. Trouvez le bouton bascule **Open to Work**
3. Activez-le et enregistrez

Le badge apparaît comme un overlay circulaire sur votre photo de profil (ou à côté de votre avatar s'il n'y a pas de photo). Il est visible sur le site public mais **masqué dans l'export impression/PDF**.

## Expérience professionnelle

Chaque entrée d'expérience comprend :

- **Intitulé de poste** et **Nom de l'entreprise**
- **Date de début** et **Date de fin** (laissez la date de fin vide pour les postes actuels — affiche « Present »)
- **Lieu** et **Code pays** (code à 2 lettres comme `us`, `ch`, `fr` — utilisé pour les icônes de drapeaux sur la chronologie)
- **Points clés** — puces décrivant vos réalisations (une par ligne)

## Logos d'entreprise

Chaque entrée d'expérience peut avoir un **logo d'entreprise**. Les logos apparaissent sur la chronologie sous forme d'images au lieu de simples noms d'entreprise.

### Télécharger un logo

1. Modifiez une entrée d'expérience
2. Dans la section **Logo d'entreprise**, cliquez sur **Choisir une image** pour télécharger un fichier (JPEG, PNG ou WebP, 5 Mo max)
3. Une petite image carrée fonctionne le mieux

### Réutiliser des logos

Cliquez sur **Utiliser un existant** pour ouvrir la grille de sélection de logos, qui affiche tous les logos précédemment téléchargés. Cliquez sur l'un d'eux pour le réutiliser — cela évite de télécharger le même logo plusieurs fois.

### Remplissage automatique

Lorsque vous saisissez un nom d'entreprise qui possède déjà un logo (provenant d'une expérience actuelle ou enregistrée), le logo est automatiquement renseigné. Cela fonctionne entre les jeux de données.

### Propagation globale

Lorsqu'un logo est défini, un bouton bascule apparaît : **« Synchroniser le logo sur toutes les expériences [Entreprise] »**. Lorsqu'il est activé :

- Le logo est appliqué à **toutes** les expériences portant le même nom d'entreprise — y compris celles des jeux de données enregistrés
- Les futures expériences pour la même entreprise hériteront automatiquement du logo
- Le désactiver ne **supprime pas** les logos déjà appliqués — cela arrête uniquement la propagation automatique future

### Supprimer un logo

Cliquez sur le bouton **Supprimer** dans la section logo pour dissocier un logo d'une expérience. Le fichier est conservé sur le disque pour réutilisation. Pour supprimer définitivement un fichier de logo inutilisé, ouvrez le sélecteur de logos et cliquez sur le bouton de suppression sur tout logo qui n'est pas utilisé.

## Certifications

Chaque certification a un **nom**, un **organisme**, une **date de délivrance**, et optionnellement une **date d'expiration** et un **identifiant de certification**. Lorsque les deux dates sont renseignées, la carte affiche la période de validité (par ex. *01/2023 - 01/2026*) ; sans date d'expiration, seule la date de délivrance est affichée.

## Formation

Chaque entrée a un **diplôme/titre**, un **établissement**, des **dates de début/fin**, et une **description** optionnelle.

## Logos d'établissements

Les entrées de formation peuvent avoir un **logo d'établissement**, tout comme les logos d'entreprise pour les expériences professionnelles.

### Télécharger un logo

1. Modifiez une entrée de formation
2. Dans la section **Logo de l'établissement**, cliquez sur **Choisir une image** pour télécharger un fichier (JPEG, PNG ou WebP, 5 Mo max)
3. Une petite image carrée fonctionne le mieux

### Réutiliser des logos

Cliquez sur **Utiliser un existant** pour ouvrir la grille de sélection de logos, qui affiche tous les logos précédemment téléchargés (y compris les logos d'entreprise). Cliquez sur l'un d'eux pour le réutiliser.

### Propagation globale

Lorsqu'un logo est défini, un bouton bascule apparaît : **« Synchroniser le logo sur toutes les formations de [Établissement] »**. Lorsqu'il est activé, le logo est appliqué à toutes les entrées de formation portant le même nom d'établissement — y compris celles des jeux de données enregistrés.

### Supprimer un logo

Cliquez sur le bouton **Supprimer** dans la section logo pour dissocier un logo d'une entrée de formation.

## Compétences

Les compétences sont organisées en **catégories** (par ex. « Langages de programmation », « Outils et plateformes »). Chaque catégorie contient des étiquettes de compétences individuelles. Les catégories peuvent avoir une **icône** sélectionnée dans une liste prédéterminée : code, serveur, base de données, cloud, paramètres, utilisateurs, mallette, processeur, couches, ou par défaut. Si aucune icône n'est choisie, le système en détecte automatiquement une en fonction du nom de la catégorie (par ex. une catégorie nommée « Programmation » obtient automatiquement l'icône code).

## Projets

Chaque projet a un **titre**, une **description**, des **technologies** (affichées sous forme d'étiquettes) et un **lien externe** optionnel. Les projets peuvent aussi avoir une **date de début** et une **date de fin** optionnelles, affichées sous le titre comme pour l'expérience professionnelle. Laissez la date de fin vide pour un projet en cours ; laissez les deux vides pour n'afficher aucune date.

## Visibilité des éléments

Chaque élément individuel (expérience, certification, entrée de formation, etc.) dispose d'un **bouton de visibilité**. Les éléments masqués sont exclus de l'impression/PDF et de la vue publique, mais restent dans l'administration pour une utilisation future.

## Réordonnancement par glisser-déposer

Dans la plupart des sections, les éléments peuvent être réordonnés en les faisant glisser. L'ordre de tri est enregistré automatiquement.
