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
- **Ouvrir l'éditeur visuel** — bascule vers l'[éditeur visuel](./visual-editor) pour cette page.

### Sections attachées

Chaque section attachée à la page apparaît dans une liste ordonnée, avec :

- une poignée de réordonnancement (glisser-déposer) ;
- une case à cocher **Afficher** — active/désactive l'instance sans la détacher (équivalent de `creopse page toggle-section-status`) ;
- le nom de la section ;
- un bouton **Données & Paramètres** — édite les données et réglages de cette instance précise de section ;
- un compteur (« X Section(s) ») en bas de liste.

Le bloc **Insérer ou retirer des sections** permet d'attacher une nouvelle instance de section à la page, ou d'en détacher une existante.

## Historique

Le bouton **Historique** se trouve dans le formulaire d'un article et d'un élément de modèle de contenu, et en haut de chaque page et de chacune de ses sections. Il liste les dernières versions, avec leur auteur, leur date et ce qu'elles ont changé.

- **Différences** montre, champ par champ, ce que la restauration de cette version ferait revenir et disparaître.
- **Restaurer** la remet en place. La version actuelle reste dans l'historique : l'opération peut donc être annulée.

L'historique d'une page contient son titre, ses sections, leur ordre et celles qui sont masquées. Une section retirée revient avec son contenu ; celles ajoutées depuis restent. Le contenu de chaque section a son propre historique.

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
