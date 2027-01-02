---
layout: doc
---

# Formulaires

L'écran **Formulaires** crée les formulaires du site, comme un formulaire de contact ou une demande de devis, et reçoit ce que les visiteurs envoient.

![Éditeur de formulaire](/images/screenshots/fr/light/form-editor.png#light-only)
![Éditeur de formulaire](/images/screenshots/fr/dark/form-editor.png#dark-only)

## Créer un formulaire

**Ajouter un formulaire** ouvre un formulaire qui a déjà un nom, un e-mail et un message. Le **Nom du formulaire** est celui qu'utilise le code du site. Il est tiré du titre, et vous pouvez en choisir un autre. Quand vous le changez, les pages qui affichent le formulaire suivent, et les anciens noms y mènent toujours : aucun autre formulaire ne peut les prendre. Mettez tout de même le nouveau nom dans le code.

Chaque champ a :

| Réglage | Rôle |
| --- | --- |
| **Nom du champ** | Ce que lit le visiteur, dans chaque langue. |
| **Réponses possibles** | Pour une liste déroulante, un choix unique ou un choix multiple. |
| **Exemple** et **Aide** | Affichés dans le champ vide, et en dessous. |
| **Obligatoire** | Le formulaire ne peut pas être envoyé sans lui. |
| **Demi-largeur** | Deux champs de ce type partagent une ligne, sauf sur téléphone. |

L'œil **masque** un champ sans le supprimer : il n'est plus demandé aux visiteurs, même s'il est obligatoire, et les messages déjà reçus le gardent.

Les types sont : texte court, e-mail, téléphone, texte long, nombre, date, liste déroulante, choix unique, choix multiple, consentement et fichier.

L'onglet **Après l'envoi** règle le message affiché au visiteur, les adresses qui reçoivent chaque message par e-mail, la réponse automatique au visiteur, et la durée de conservation des messages.

## Placer un formulaire sur une page

Ajoutez la section **Formulaire** à une page, puis choisissez le formulaire. Le site n'a besoin d'aucun code.

Pour le placer ailleurs, utilisez le composant avec le **Nom du formulaire**, que la liste des formulaires affiche et permet de copier :

::: code-group

```vue [Vue]
<SiteForm name="contact" />
```

```tsx [React]
<SiteForm name="contact" />
```

:::

Le formulaire suit la police et les couleurs de la page. Pour changer son apparence, visez ses classes, par exemple `.creopse-form .creopse-form__input`. Pour tout dessiner vous-même, `useSiteForm(name)` donne les champs, les valeurs, les erreurs et `submit()`.

Pour garder la section **Formulaire** avec votre propre design, créez un composant de section `SiteForm` dans le site : il remplace celui de Creopse.

Une de vos sections peut aussi contenir un formulaire : utilisez le type de champ `form` dans sa structure de données. Sa valeur est le nom du formulaire.

## Lire les messages

![Messages des formulaires](/images/screenshots/fr/light/form-messages.png#light-only)
![Messages des formulaires](/images/screenshots/fr/dark/form-messages.png#dark-only)

Chaque message a un suivi : **nouveau**, **lu**, **traité** ou **indésirable**. L'ouvrir le marque comme lu. Vous pouvez ajouter une note pour votre équipe, télécharger les fichiers joints, répondre par e-mail et chercher dans tous les messages.

**Exporter** enregistre les messages d'un formulaire dans un tableau qu'Excel et les autres tableurs ouvrent.

## Notifications

- Les comptes qui peuvent traiter les messages sont prévenus dans le panneau.
- Les adresses réglées dans le formulaire reçoivent chaque message en entier. Répondre à cet e-mail répond au visiteur.
- Sans adresse dans le formulaire, les comptes qui traitent les messages le reçoivent, s'ils acceptent les e-mails.
- La réponse automatique a besoin d'un champ **E-mail**. Une adresse reçoit une réponse par heure pour chaque formulaire.

## Protection

Le serveur vérifie chaque message d'après le formulaire. Chaque visiteur peut envoyer un nombre limité de messages, avec la même limite que pour les [formulaires basés sur un modèle de contenu](../development/content-models). Un champ caché piège les robots. Il n'y a pas de captcha.

Les fichiers joints restent hors du dossier public et ne se téléchargent que depuis le panneau. Les documents et les images sont acceptés, jusqu'à 10 Mo chacun.

```php
// config/creopse.php
'forms' => [
    // ...
    'disk' => env('CREOPSE_FORMS_DISK', 'local'), // jamais un disque public
    'file_types' => null, // par exemple ['pdf', 'jpg', 'png']
    'max_file_size_kb' => env('CREOPSE_FORMS_MAX_FILE_SIZE_KB', 10240),
],
```

Les limites de PHP (`upload_max_filesize` et `post_max_size`) s'appliquent aussi.

::: warning Sauvegardes
Les sauvegardes du panneau ne contiennent pas les fichiers joints aux messages. Sauvegardez aussi le dossier `storage/app` du serveur si vous en avez besoin.
:::

## Permissions

| Permission | Donne |
| --- | --- |
| `manage-content` | La création et la modification des formulaires |
| `manage-form-messages` | La lecture, l'export et la suppression des messages |

Supprimer un formulaire qui a des messages demande les deux. La suppression automatique des anciens messages a besoin du [planificateur](../deployment/production) du serveur.
