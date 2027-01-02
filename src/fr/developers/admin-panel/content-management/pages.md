---
layout: doc
---

# Pages

Cette rubrique (repérable dans le menu latéral sous l'intitulé **Sections de page**) gère les pages du site et l'assemblage de leurs sections. Elle correspond côté CLI au groupe [`creopse page`](../../resources/cli#creopse-page-alias-pag).

![Pages](/images/screenshots/fr/light/page-management.png#light-only)
![Pages](/images/screenshots/fr/dark/page-management.png#dark-only)

## Liste des pages

Un champ **Filtrer les pages** permet de rechercher une page par nom dans la liste. En bas de liste :

- **Ajouter une page** — crée une nouvelle page (titre par langue, position d'affichage).
- **Réorganiser les pages** — modifie l'ordre des pages dans la liste (n'affecte pas leur URL).

## Détail d'une page

En sélectionnant une page dans la liste :

- **Modifier la page** — édite le titre (par langue), le contenu et la position de la page.
- **Supprimer** — supprime la page.
- **Référencement** — règle le titre, la description et l'image de partage de la page (voir [plus bas](#referencement)).
- **Ouvrir l'éditeur visuel** — bascule vers l'[éditeur visuel](./visual-editor) pour cette page.

### Sections attachées

Chaque section attachée à la page apparaît dans une liste ordonnée, avec :

- une poignée de réordonnancement (glisser-déposer) ;
- une case à cocher **Afficher** — active/désactive l'instance sans la détacher (équivalent de `creopse page toggle-section-status`) ;
- le nom de la section ;
- un bouton **Données & Paramètres** — édite les données et réglages de cette instance précise de section ;
- un compteur (« X Section(s) ») en bas de liste.

Le bloc **Insérer ou retirer des sections** permet d'attacher une nouvelle instance de section à la page, ou d'en détacher une existante.

## Référencement

Le bouton **Référencement** ouvre ce que Google et les réseaux sociaux montrent de la page, avec un aperçu qui suit votre saisie.

![Référencement](/images/screenshots/fr/light/page-seo.png#light-only)
![Référencement](/images/screenshots/fr/dark/page-seo.png#dark-only)

| Champ | Quand il est vide |
| --- | --- |
| **Titre** (par langue) | Le titre de l'élément de menu, puis le nom du site. |
| **Description** (par langue) | La description du site. |
| **Image de partage** | L'icône du site. |

- Le titre est utilisé tel quel : ajoutez-y vous-même le nom du site si vous le souhaitez. Au-delà d'environ 60 caractères pour le titre et 155 pour la description, les moteurs de recherche coupent en général le texte.
- Sur une page qui affiche des articles ou des éléments d'un modèle de contenu, chaque contenu garde son propre titre. La description et l'image servent aux contenus qui n'en ont pas.
- Un élément de menu qui mène à une section de la page garde son propre titre.
- L'enregistrement s'applique immédiatement, sans brouillon, et ajoute une version à l'historique de la page.
- Le bouton est désactivé tant que l'ordre ou l'affichage des sections n'est pas enregistré.

### Cacher une page

**Cacher cette page des moteurs de recherche** demande à Google et aux autres de ne pas la montrer : une page de remerciement, une offre réservée, une page en préparation. Elle reste ouverte à tous ceux qui ont son adresse : ce n'est pas une protection.

- Une page qui affiche des articles ou des éléments d'un modèle de contenu les cache tous.
- Une page cachée porte la mention **Cachée des moteurs de recherche** à côté de son nom.

Les moteurs de recherche et les réseaux sociaux gardent ce qu'ils ont lu : un changement peut mettre plusieurs jours à apparaître.

## Historique

Le bouton **Historique** se trouve dans le formulaire d'un article et d'un élément de modèle de contenu, et en haut de chaque page et de chacune de ses sections. Il liste les dernières versions, avec leur auteur, leur date et ce qu'elles ont changé.

- **Différences** montre, champ par champ, ce que la restauration de cette version ferait revenir et disparaître.
- **Restaurer** la remet en place. La version actuelle reste dans l'historique : l'opération peut donc être annulée.

L'historique d'une page contient son titre, ses réglages de référencement, ses sections, leur ordre et celles qui sont masquées. Une section retirée revient avec son contenu ; celles ajoutées depuis restent. Le contenu de chaque section a son propre historique.

Le statut, l'adresse et l'auteur d'un contenu ne changent pas. Les 30 dernières versions sont gardées — voir [Configuration](../../development/configuration#versions-des-contenus).

### Deux personnes sur le même contenu

Si quelqu'un d'autre a enregistré le contenu après que vous l'avez ouvert, un message dit qui et quand avant que rien ne soit écrasé. **Écraser** garde votre version, et la sienne reste dans l'historique. **Annuler** laisse vos modifications dans le formulaire.

## Brouillons

**Enregistrer le brouillon** garde vos modifications sans changer le site, qui affiche la version publiée jusqu'à ce que vous choisissiez **Publier**. Le bouton est présent pour un article publié, un élément de modèle de contenu actif, une section, et l'ordre ou l'affichage des sections d'une page.

- Un contenu a un seul brouillon, gardé sur le serveur : on le retrouve depuis un autre appareil, et toute personne qui peut modifier le contenu le voit et peut le continuer.
- À l'ouverture du contenu, le formulaire montre le brouillon, avec son auteur et sa date. **Supprimer le brouillon** revient à la version publiée.
- Les listes signalent les contenus qui ont des **modifications non publiées**. Un point signale les pages concernées dans le menu.
- Si quelqu'un d'autre a enregistré un brouillon depuis que vous avez ouvert le contenu, un message vous prévient avant de le remplacer. Un brouillon remplacé ou supprimé est perdu : il ne fait pas partie de l'historique.
- Une version de l'historique ne peut pas être restaurée tant qu'un brouillon existe.

L'ajout et le retrait de sections s'appliquent toujours immédiatement.

::: tip Pour les développeurs
La création de pages et l'attachement de sections (avec `link-id`, ordre, activation) peuvent aussi être scriptés via la CLI — voir [Pages](../../development/pages) et le détail du fonctionnement des sections dans [Sections & Widgets](../../development/sections-widgets).
:::

::: tip Voir aussi
Une version orientée utilisateur final de cette rubrique existe dans le [Guide Utilisateur](../../../users/sections/content-management).
:::
