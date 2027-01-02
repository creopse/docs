---
layout: doc
---

# Paramètres

Configurez les options générales de votre site, réparties en onglets : **Général**, **Apparence**, **Contenu**, **Traduction**, **Assistant IA**, **Sécurité**, **E-mails** et **Webhooks**. Un plugin qui a des paramètres ajoute son propre onglet.

![Paramètres](/images/screenshots/fr/light/settings.png#light-only)
![Paramètres](/images/screenshots/fr/dark/settings.png#dark-only)

## Général

Qui peut s'inscrire, et l'adresse de l'administration. Quand vous changez cette adresse, l'administration s'ouvre de nouveau à la nouvelle. Une adresse que le site utilise déjà, comme celle d'une page, est refusée.

Sous **Commentaires et newsletter**, deux choix, activés sur un nouveau site :

- **Valider les commentaires avant de les publier** : un commentaire ne paraît sur le site qu'une fois publié par vous, voir [Gestion des actualités](./news-management#commentaires).
- **Confirmer les adresses de la newsletter** : la personne qui s'inscrit reçoit un e-mail avec un lien, et n'est abonnée qu'après l'avoir utilisé. Il faut un serveur d'envoi : sans lui, les adresses sont ajoutées directement.

Sous **Langues du site**, **Une adresse par langue** aide les moteurs de recherche à trouver le site dans chaque langue. La langue par défaut garde ses adresses, l'autre ajoute son code : `/contact` et `/en/contact`. Le choix est désactivé au départ : demandez à votre développeur si votre site est prêt avant de l'activer, et ne changez plus la langue par défaut ensuite, car les adresses déjà connues des moteurs changeraient.

## Apparence

Éléments graphiques de l'administration (logo, icône, et leurs versions monochromes) et personnalisation des pages d'authentification (image et couleur d'arrière-plan, en mode clair et sombre).

## Traduction

Un bouton traduit les champs multilingues avec le service de votre choix : Google Translate ou DeepL, avec une clé d'API de leur part, ou l'assistant IA.

## Assistant IA

L'[assistant IA](./assistant) propose des textes : brouillons, corrections, textes alternatifs des images. Il lui faut une clé d'Anthropic (Claude) ou d'OpenAI, payée à l'usage. Fixez la dépense maximale par mois : une fois atteinte, l'assistant s'arrête jusqu'au mois suivant.

## E-mails

Tant que le serveur d'envoi n'est pas réglé, aucun e-mail ne part : ni les liens de mot de passe, ni les codes de connexion. Le tableau de bord le rappelle.

Renseignez les informations SMTP données par votre hébergeur ou votre service d'envoi, puis l'adresse qui recevra l'e-mail d'essai. **Essayer et enregistrer** envoie d'abord cet e-mail, puis demande votre mot de passe. Si l'essai échoue, rien n'est enregistré et la raison s'affiche.

## Webhooks

Un webhook prévient un autre outil, comme votre CRM, un tableur, Zapier ou Make, dès qu'un message de formulaire arrive ou qu'un contenu change. Collez l'adresse que cet outil vous donne, choisissez ce qu'il suit, puis appuyez sur **Tester** pour vérifier qu'un message arrive.

**Historique** montre ce qui a été envoyé et la réponse. Un message qui n'arrive pas est renvoyé tout seul plusieurs fois.

## Actions globales

- **Exporter** télécharge une copie de vos réglages actuels, sans les clés d'API de traduction.
- **Importer** remplit les réglages depuis un fichier exporté précédemment. Vérifiez-les, puis enregistrez.
- **Restaurer** revient aux valeurs par défaut : les logos, les couleurs, les clés d'API de traduction et l'adresse de l'administration sont effacés.
- **Enregistrer** applique les modifications en cours.

::: tip
Exportez vos paramètres avant un changement important — cela vous permet de revenir en arrière facilement en cas d'erreur.
:::

::: tip Vous êtes développeur ?
Une version technique de cette rubrique existe dans la [Documentation Développeur](../../developers/admin-panel/customization).
:::
