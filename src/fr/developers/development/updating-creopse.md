---
layout: doc
---

# Mise à jour de Creopse

Le package `creopse/creopse` est versionné via des tags Git (série `v0.x` actuellement — API encore susceptible d'évoluer) et se met à jour comme n'importe quelle dépendance Composer, avec une particularité : les fichiers publiés dans l'application hôte à l'installation ne se mettent pas à jour tout seuls.

## 1. Mettre à jour le package

```bash
composer update creopse/creopse
```

Cette commande reste dans la même série : un site qui demande `^0.4` ne reçoit pas la 0.5. Pour changer de série, lisez d'abord le [changelog](https://github.com/creopse/laravel-package/blob/master/CHANGELOG.md), puis demandez la nouvelle version :

```bash
composer require "creopse/creopse:^0.5" -W
```

## 2. Mettre à jour le site

```bash
php artisan creopse:update
```

Disponible depuis la 0.3, cette commande :

- remplace l'interface d'administration, en gardant `config.jsonc`, `.htaccess` et les plugins de `public/creopse` ;
- lance les migrations et ajoute les permissions manquantes ;
- crée les [copies WebP](./utilities#images) des images déjà présentes, si elles manquent ;
- vide les caches de Laravel ;
- supprime `public/robots.txt` s'il ne contient aucune règle, pour laisser place à [celui de Creopse](./seo).

Elle ne touche à aucun autre fichier du site (`resources/`, `routes/`, `config/`, `.env`...).

En production, elle demande une confirmation avant les migrations. Dans un script de déploiement, ajoutez `--no-interaction` : les migrations sont alors lancées sans question. L'option `--no-migrate` laisse la base de données telle quelle, et `--no-images` ne crée pas les copies des images : la première fois, elles peuvent prendre du temps sur un site qui en a beaucoup.

::: tip
Si votre déploiement met en cache la configuration ou les vues (`config:cache`, `view:cache`), lancez ces commandes après `creopse:update`.
:::

## 3. Reprendre les fichiers de départ

Les fichiers copiés dans le site à l'installation vous appartiennent. Quand l'un d'eux doit changer, le changelog l'indique.

Pour repartir de tous les fichiers de la nouvelle version, relancez l'installation :

```bash
php artisan creopse:install -t vue   # ou -t react, selon le frontend du projet
```

::: warning
Cette commande supprime et remplace `resources/`, `routes/`, `database/migrations`, `database/seeders`, et remplace entre autres `config/`, `app/Models` et `package.json`. Committez ou sauvegardez vos modifications avant. L'option `--no-force` conserve tous les fichiers existants et n'ajoute que ceux qui manquent.
:::

Sur un site où Creopse est déjà installé, `.env` (y compris son `APP_KEY`), `.env.production`, `.npmrc`, `composer.json` et `README.md` ne sont jamais remplacés.

Voir aussi [Déploiement en production](../deployment/production) pour la checklist à revalider après une mise à jour.
