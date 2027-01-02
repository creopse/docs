---
layout: doc
---

# Webhooks

Un webhook prévient un autre outil (un CRM, un tableur, Zapier, Make, votre propre serveur) dès qu'il se passe quelque chose sur le site. Ils se gèrent dans **Paramètres › Webhooks**.

![Webhooks](/images/screenshots/fr/light/webhooks.png#light-only)
![Webhooks](/images/screenshots/fr/dark/webhooks.png#dark-only)

## Ajouter un webhook

1. Dans l'autre outil, créez une adresse qui reçoit des webhooks. Dans Zapier, c'est le déclencheur **Catch Hook** de *Webhooks by Zapier* ; dans Make, le module **Custom webhook**.
2. Dans l'administration, ajoutez un webhook avec cette adresse et choisissez ce qu'il suit.
3. Appuyez sur **Tester** : le site envoie un message et dit aussitôt s'il a été reçu.

L'adresse doit commencer par `https://` et être accessible depuis internet.

## Événements

| Événement | Quand |
| --- | --- |
| `form.message` | Un formulaire créé dans l'administration reçoit un message |
| `article.created`, `.updated`, `.published`, `.unpublished`, `.deleted` | Un article change |
| `page.created`, `.updated`, `.deleted` | Une page ou une de ses sections change |
| `item.created`, `.updated`, `.published`, `.unpublished`, `.deleted` | Un élément d'un modèle de contenu change, y compris ceux envoyés par les visiteurs |
| `comment.created` | Un commentaire est écrit |
| `user.registered` | Un compte est créé |

Une action peut envoyer plusieurs messages : publier un article envoie `article.updated` et `article.published`.

## Ce qui est envoyé

Une requête `POST` en JSON, toujours avec les trois mêmes clés :

```json
{
  "type": "form.message",
  "timestamp": "2027-01-02T09:30:00Z",
  "data": {
    "id": 12,
    "form": { "name": "contact", "title": { "en": "Contact us", "fr": "Contact" } },
    "fields": { "name": "Ada", "email": "ada@example.com", "message": "Bonjour !" },
    "email": "ada@example.com",
    "language": "fr",
    "page": "/contact",
    "sent_at": "2027-01-02T09:30:00Z"
  }
}
```

- Un texte écrit en plusieurs langues est un objet, avec une clé par langue.
- Un fichier joint donne son nom et sa taille. Le fichier lui-même reste sur le site.
- Les articles et les éléments de contenu viennent avec leur adresse (`url`) quand ils en ont une.

## Recevoir les messages sur votre serveur

Répondez avec un code de 200 à 299 en moins de 10 secondes. Les redirections ne sont pas suivies.

Chaque message est signé selon [Standard Webhooks](https://www.standardwebhooks.com), qui a des bibliothèques pour la plupart des langages. La clé de signature se trouve dans la modification du webhook.

```js
import { Webhook } from 'standardwebhooks'

// Lève une erreur si le message ne vient pas du site. Donnez-lui le corps brut.
const message = new Webhook(process.env.WEBHOOK_SECRET).verify(rawBody, request.headers)
```

Un message peut arriver deux fois, et dans un autre ordre que les événements. L'en-tête `webhook-id` reste le même à chaque envoi d'un message : servez-vous-en pour ignorer ceux que vous avez déjà.

## Quand un message n'arrive pas

Il est renvoyé après 1 minute, 5 minutes, 30 minutes, 2 heures, puis 12 heures. Ensuite, il est marqué en échec. **Historique** montre ce qui a été envoyé et la réponse de l'autre outil, et permet de renvoyer un message.

Les essais suivants ont besoin du [planificateur](../deployment/production) du serveur.

Les messages d'un webhook en pause qui attendaient encore partent quand il est réactivé. Ce qui se passe pendant la pause n'est pas envoyé.

## Permissions et données personnelles

La permission `manage-app-settings` donne la gestion des webhooks. Un compte ne suit que ce qu'il peut lire dans l'administration : les messages des formulaires demandent `manage-form-messages`, les inscriptions `view-users`, les commentaires `manage-news`, les articles une des permissions sur les articles, et les éléments de contenu `view-content`.

Ce qui a été envoyé est gardé 15 jours, et effacé dès que le message, l'élément de contenu, le commentaire ou le compte est supprimé. Ce que l'autre outil a reçu, c'est à vous de l'y supprimer.

```php
// config/creopse.php
'webhooks' => [
    // Appelle aussi les adresses http:// et le réseau interne : pour le développement seulement
    'allow_private' => env('CREOPSE_WEBHOOKS_ALLOW_PRIVATE', false),
    'keep_days' => env('CREOPSE_WEBHOOKS_KEEP_DAYS', 15),
],
```
