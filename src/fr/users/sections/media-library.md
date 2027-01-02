---
layout: doc
---

# Médiathèque

La médiathèque centralise toutes les images, vidéos, audios et documents de votre site. Un fichier importé ici peut être réutilisé sur n'importe quelle page sans avoir à le téléverser à nouveau.

![Médiathèque](/images/screenshots/fr/light/media-library.png#light-only)
![Médiathèque](/images/screenshots/fr/dark/media-library.png#dark-only)

## Retrouver un fichier

- Les onglets **Tous / Image / Vidéo / Audio / Document / Autre** filtrent la médiathèque par type de fichier.
- Le filtre **Mois** et le champ **Rechercher** affinent la liste.
- L'onglet **Corbeille** regroupe les fichiers supprimés, encore récupérables.

## Ajouter un fichier

Le bouton **Ajouter** en haut à droite ouvre le téléversement d'un nouveau fichier.

## Décrire une image

Les informations d'une image ont un champ **Texte alternatif**, un par langue. Il dit ce que l'image montre aux personnes qui ne la voient pas, et aux moteurs de recherche. Écrivez une phrase courte, comme vous la décririez au téléphone, sans commencer par « Image de ».

![Texte alternatif](/images/screenshots/fr/light/image-alt.png#light-only)
![Texte alternatif](/images/screenshots/fr/dark/image-alt.png#dark-only)

Il s'écrit une seule fois : le site l'utilise partout où l'image est affichée, y compris dans les textes des articles. Laissez-le vide pour une image purement décorative.

Pour retrouver les images à décrire, ouvrez l'onglet **Images** de la médiathèque et cochez **Sans texte alternatif**.

## Actions sur un fichier

Chaque vignette propose ces actions : voir les informations du fichier, copier son adresse, le modifier si c'est une image, et le supprimer.

::: tip
Une case à cocher par fichier (et **Tout sélectionner** en haut de la liste) permet d'appliquer une action à plusieurs fichiers à la fois.
:::

## Où un fichier est utilisé

Les informations d'un fichier listent les contenus qui l'affichent : pages, sections, articles, éléments de contenu, menus, paramètres. Un clic ouvre chacun d'eux. Un contenu dont seul le brouillon affiche le fichier porte la mention **Brouillon**, et les contenus auxquels vous n'avez pas accès sont seulement comptés.

![Où un fichier est utilisé](/images/screenshots/fr/light/media-usages.png#light-only)
![Où un fichier est utilisé](/images/screenshots/fr/dark/media-usages.png#dark-only)

- **Supprimer** dit combien de contenus utilisent le fichier. Ils continuent de l'afficher : le fichier quitte la médiathèque, mais reste sur le serveur.
- **Modifier** recadre ou tourne une image. À l'enregistrement, **Oui** remplace le fichier, et les contenus qui l'utilisent affichent le nouveau ; **Non** garde le fichier et ajoute l'image retouchée à la médiathèque.

Les données que les extensions gardent de leur côté ne sont pas consultées.

::: tip Vous êtes développeur ?
Une version technique de cette rubrique existe dans la [Documentation Développeur](../../developers/admin-panel/media-management).
:::
