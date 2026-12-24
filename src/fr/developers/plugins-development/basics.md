---
layout: doc
---

# Créer un plugin

Un plugin ajoute quelque chose à un site Creopse sans toucher à Creopse : des pages dans l'administration, des pages publiques, des tables, des commandes, des réactions à ce qui se passe sur le site. Il s'écrit en PHP avec Laravel, et en Vue ou en React pour sa partie dans l'administration.

Ce guide va d'un dossier vide à un plugin installé sur un site : un **tableau d'annonces**, dont les annonces s'écrivent dans l'administration et se lisent à l'adresse `/notices`. La [référence](./reference) donne la liste de tout ce qu'un plugin peut faire.

## Ce qu'il faut

- un site local avec Creopse 0.4 ou plus récent, et sa base de données ;
- PHP 8.3 et Composer ;
- Node.js 20 ou plus récent et pnpm, pour les pages de l'administration ;
- la [CLI de Creopse](../resources/cli) : `npm install -g @creopse/cli`.

## 1. Le créer

Depuis le dossier du site :

```bash
creopse plugin create acme/board --panel vue --title "Annonces"
```

`acme` est le nom de celui qui fait le plugin, `board` celui du plugin. `--panel` accepte `vue`, `react`, ou `none` pour un plugin qui n'ajoute rien à l'administration.

Le plugin est écrit à côté du site, dans `../board`, puis **relié** : le site l'utilise à cet endroit, et vous ne copiez jamais rien. Ensuite :

```bash
cd ../board
pnpm install
pnpm dev
```

Ouvrez l'administration : **Annonces** est dans le menu. Le plugin est au départ un exemple qui fonctionne, une liste de notes. Elles seront nos annonces.

`pnpm dev` reste ouvert pendant que vous écrivez. Ce que vous changez dans `panel/` s'affiche aussitôt.

## 2. En faire le tour

```text
plugin.json                    son nom, sa version, ses pages, ses réglages
src/BoardPlugin.php            là où il démarre
src/Models, src/Http           les notes et leurs routes
routes/api.php                 les adresses que l'administration appelle
database/migrations            sa table
lang/                          ses textes, pour le serveur
panel/pages/Notes.vue          sa page dans l'administration
panel/components/Dashboard.vue son bloc dans le tableau de bord
panel/texts                    ses textes, pour l'administration
tests/                         ses tests
```

Ces dossiers sont trouvés tout seuls. `src/BoardPlugin.php` ne contient que ce qui n'a pas de fichier à soi : une permission, une réaction aux articles publiés, des résultats dans la recherche.

## 3. Ajouter une page publique

Les routes de `routes/web.php` sont des pages du site. Créez le fichier :

```php
<?php

use Acme\Board\Models\Note;
use Creopse\Creopse\PluginManager;
use Illuminate\Support\Facades\Route;

Route::get('notices', fn (PluginManager $manager) => view('acme-board::notices', [
    'title' => $manager->setting('acme/board', 'pageTitle'),
    'notices' => Note::latest('id')->limit(20)->get(),
]))->name('acme-board.notices');
```

Sa vue va dans `resources/views/notices.blade.php`. Les vues d'un plugin s'appellent par son nom, ici `acme-board::` :

```blade
<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>{{ $title }}</title>
</head>
<body>
    <h1>{{ $title }}</h1>
    <ul>
        @foreach ($notices as $notice)
            <li>{{ $notice->text }}</li>
        @endforeach
    </ul>
</body>
</html>
```

## 4. Ajouter un réglage

Le titre de la page revient au propriétaire du site. Dans `plugin.json`, ajoutez un champ à `settings.fields` :

```json
{
  "key": "pageTitle",
  "label": { "en": "Title of the page", "fr": "Titre de la page" },
  "required": true,
  "default": "Notices",
  "rules": "max:60"
}
```

C'est tout. Rechargez l'administration : le champ est dans **Paramètres → Annonces**. Creopse le dessine, le vérifie et l'enregistre.

Écrivez une annonce dans l'administration, puis ouvrez `/notices` sur le site.

## 5. Le tester

Les tests font tourner le plugin dans un Creopse à eux, jamais sur votre site. Ajoutez celui-ci à `tests/BoardPluginTest.php` :

```php
public function test_everyone_reads_the_notices(): void
{
    Note::create(['text' => 'Closed on <Monday>']);
    $this->app->make(PluginSettings::class)->save('acme/board', ['pageTitle' => 'What is new']);

    $this->get('/notices')->assertOk()->assertSee('What is new')->assertSee('Closed on <Monday>');
}
```

```bash
composer setup   # une fois : installe ce Creopse
composer test
pnpm test        # les pages de l'administration
```

## 6. L'empaqueter

```bash
composer package
```

La commande vérifie `plugin.json`, construit la partie administration, et écrit `dist/acme-board-1.0.0.zip`. Une erreur dans le manifeste l'arrête, avec l'endroit :

```text
✖ plugin.json:
  - "settings.fields[0].type" must be one of: text, textarea, number, boolean, select, color, email, url, secret.
```

## 7. L'installer sur un site

Téléversez le ZIP dans la page **[Extensions](../admin-panel/plugins)** de l'administration et activez-le, ou depuis le dossier du site :

```bash
php artisan plugin:install acme-board-1.0.0.zip
```

Pour la version suivante, changez `version` dans `plugin.json`, relancez `composer package`, puis utilisez **Mettre à jour** dans l'administration ou `php artisan plugin:update`. Les données restent en place, et les nouvelles migrations sont lancées.

::: tip Sur votre propre site
Le site utilise déjà le plugin depuis votre dossier. Pour y essayer le ZIP, retirez d'abord le lien en gardant les annonces : `php artisan plugin:uninstall acme/board --keep-data`. Votre dossier n'est pas touché.
:::

## Ensuite

- [Pages d'administration](./admin-pages) : ce qu'une page peut utiliser de l'administration, les bibliothèques, les styles.
- [Référence](./reference) : chaque champ de `plugin.json`, les événements, les réglages, les commandes.
