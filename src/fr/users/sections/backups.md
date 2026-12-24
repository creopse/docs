---
layout: doc
---

# Sauvegardes

Une sauvegarde réunit la base de données, les extensions et les médias du site dans un seul fichier. Elle permet de revenir en arrière après une erreur, une mise à jour ou une panne.

Cette rubrique demande la permission **Gérer les sauvegardes**, que seul le super administrateur a au départ : une sauvegarde contient toutes les données du site.

## Faire une sauvegarde

**Sauvegarder maintenant** en lance une. Décochez **Inclure les médias** pour ne garder que la base de données, plus légère. La sauvegarde continue même si vous quittez la page.

## Sauvegarde automatique

Choisissez la fréquence (chaque nuit, chaque semaine, chaque mois) et le nombre de sauvegardes à garder. Les plus anciennes sont supprimées ; celles que vous lancez vous-même ne le sont jamais.

La bande de petites cases montre les jours qui ont une sauvegarde. Une case vide au milieu est une nuit manquée.

Si un message indique que la sauvegarde automatique ne peut pas démarrer, transmettez-le à la personne qui gère le serveur.

## Télécharger

Par défaut, les sauvegardes sont sur le même serveur que le site. Téléchargez-en une de temps en temps et gardez-la ailleurs, en lieu sûr.

## Restaurer

**Restaurer** donne la commande à lancer sur le serveur. Tout ce qui a été ajouté ou modifié depuis la sauvegarde est perdu, et tout le monde doit se reconnecter. Voir [les détails pour les développeurs](../../developers/deployment/production#sauvegardes).
