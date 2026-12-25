---
layout: doc
---

# Newsletter

Cette rubrique gère les abonnés à la newsletter du site (par email et par téléphone) ainsi que les campagnes envoyées, à travers trois onglets.

## Emails de la newsletter

![Emails de la newsletter](/images/screenshots/fr/light/newsletter-emails.png#light-only)
![Emails de la newsletter](/images/screenshots/fr/dark/newsletter-emails.png#dark-only)

Liste des adresses email abonnées (colonnes **Email**, **Création**). **Ajouter une adresse email** en inscrit une manuellement ; **Exporter**/**Importer** permettent de gérer la liste en lot via un fichier (`.xlsx` ou `.csv`).

## Numéros de la newsletter

![Numéros de la newsletter](/images/screenshots/fr/light/newsletter-numbers.png#light-only)
![Numéros de la newsletter](/images/screenshots/fr/dark/newsletter-numbers.png#dark-only)

Même principe que les emails, pour les abonnés par numéro de téléphone.

## Campagnes de la newsletter

![Campagnes de la newsletter](/images/screenshots/fr/light/newsletter-campaigns.png#light-only)
![Campagnes de la newsletter](/images/screenshots/fr/dark/newsletter-campaigns.png#dark-only)

Liste des campagnes envoyées (colonnes **Titre**, **Sujet**). **Ajouter une campagne** en crée une nouvelle.

Sous le titre, l'état du dernier envoi : jamais envoyée, en cours, envoyée, arrêtée ou envoyée avec des échecs.

### Envoyer une campagne

1. **M'envoyer un essai** envoie la campagne à votre propre adresse, pour la voir dans une vraie boîte mail.
2. **Lancer la campagne** l'envoie à ses destinataires encore abonnés. L'envoi continue même si vous quittez la page. Pendant ce temps, la campagne ne peut pas être modifiée, et le même bouton permet d'**arrêter l'envoi**.
3. **Historique** montre chaque envoi. Si des messages ont échoué ou n'étaient pas partis à l'arrêt, un bouton les envoie aux seuls destinataires restants.

Une adresse e-mail reçoit la campagne mise en forme ; un numéro de téléphone reçoit le contenu brut par SMS.

::: tip Le planificateur
Les longues listes sont envoyées par le [planificateur de Laravel](https://laravel.com/docs/scheduling#running-the-scheduler), qui doit tourner sur le serveur. Sans lui, l'envoi n'avance que tant que la page des campagnes reste ouverte.
:::

Les SMS partent du premier numéro de téléphone du site, ou de `TWILIO_FROM` s'il est défini. `TWILIO_SID` et `TWILIO_TOKEN` sont nécessaires.

### Confirmation d'une adresse

Quand **Confirmer les adresses de la newsletter** est activé dans les paramètres, la personne qui s'inscrit depuis le site reçoit un e-mail avec un lien. Tant qu'elle ne l'a pas utilisé, l'adresse porte l'état **À confirmer** et ne reçoit aucune campagne ; après 7 jours, elle est supprimée. Les adresses ajoutées ou importées depuis l'administration n'ont pas à être confirmées.

Il faut un [serveur d'envoi](../customization) : sans lui, les adresses sont ajoutées directement. `APP_URL` doit être la vraie adresse du site, car le lien commence par elle. Dans le formulaire du site, `needsConfirmation` indique s'il faut inviter la personne à consulter sa messagerie, voir [`useNewsletter()`](../../development/utilities#usenewsletter).

### Désabonnement

Chaque e-mail se termine par un lien de désabonnement, et les messageries affichent leur propre bouton. `APP_URL` doit donc être la vraie adresse du site. La personne désabonnée reste dans la liste avec l'état **Désabonné** et ne reçoit plus rien ; un import ne la réinscrit pas. Elle peut se réinscrire par le formulaire du site.
