---
layout: doc
---

# Create a plugin

A plugin adds something to a Creopse site without touching Creopse: pages in the admin panel, public pages, tables, commands, reactions to what happens on the site. It is written in PHP with Laravel, and in Vue or React for its part in the admin panel.

This guide goes from an empty folder to a plugin installed on a site: a **notice board**, whose notices are written in the admin panel and read by everyone at `/notices`. The [reference](./reference) lists everything a plugin can do.

## What you need

- a local site with Creopse 0.4 or later, and its database;
- PHP 8.3 and Composer;
- Node.js 20 or later and pnpm, for the pages in the admin panel;
- the [Creopse CLI](../resources/cli): `npm install -g @creopse/cli`.

## 1. Create it

From the folder of the site:

```bash
creopse plugin create acme/board --panel vue --title "Notice board"
```

`acme` is the name of who makes the plugin, `board` that of the plugin. `--panel` takes `vue`, `react`, or `none` for a plugin that adds nothing to the admin panel.

The plugin is written next to the site, in `../board`, then **linked**: the site uses it from there, and you never copy anything. Then:

```bash
cd ../board
pnpm install
pnpm dev
```

Open the admin panel: **Notice board** is in the menu. The plugin starts as an example that runs, a list of notes. They will be our notices.

`pnpm dev` stays open while you write. What you change in `panel/` shows at once.

## 2. Look around

```text
plugin.json                    its name, its version, its pages, its settings
src/BoardPlugin.php            where it starts
src/Models, src/Http           the notes and their routes
routes/api.php                 the addresses that the panel calls
database/migrations            its table
lang/                          its texts, for the server
panel/pages/Notes.vue          its page in the admin panel
panel/components/Dashboard.vue its block in the dashboard
panel/texts                    its texts, for the panel
tests/                         its tests
```

These folders are found by themselves. `src/BoardPlugin.php` only holds what has no file of its own: a permission, a reaction to published articles, results in the search.

## 3. Add a public page

The routes of `routes/web.php` are pages of the site. Create the file:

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

Its view goes in `resources/views/notices.blade.php`. The views of a plugin are called by its name, here `acme-board::`:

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

## 4. Add a setting

The title of the page is for the owner of the site to choose. In `plugin.json`, add a field to `settings.fields`:

```json
{
  "key": "pageTitle",
  "label": { "en": "Title of the page", "fr": "Titre de la page" },
  "required": true,
  "default": "Notices",
  "rules": "max:60"
}
```

That is all. Reload the admin panel: the field is in **Settings → Notice board**. Creopse draws it, checks it and stores it.

Write a notice in the panel, then open `/notices` on the site.

## 5. Test it

The tests run the plugin in a Creopse of their own, never on your site. Add this one to `tests/BoardPluginTest.php`:

```php
public function test_everyone_reads_the_notices(): void
{
    Note::create(['text' => 'Closed on <Monday>']);
    $this->app->make(PluginSettings::class)->save('acme/board', ['pageTitle' => 'What is new']);

    $this->get('/notices')->assertOk()->assertSee('What is new')->assertSee('Closed on <Monday>');
}
```

```bash
composer setup   # once: installs this Creopse
composer test
pnpm test        # the pages of the panel
```

## 6. Package it

```bash
composer package
```

This checks `plugin.json`, builds the panel part, and writes `dist/acme-board-1.0.0.zip`. A mistake in the manifest stops there, with its place:

```text
✖ plugin.json:
  - "settings.fields[0].type" must be one of: text, textarea, number, boolean, select, color, email, url, secret.
```

## 7. Install it on a site

Upload the ZIP in the **[Plugins](../admin-panel/plugins)** page of the panel and enable it, or from the folder of the site:

```bash
php artisan plugin:install acme-board-1.0.0.zip
```

For the next version, change `version` in `plugin.json`, run `composer package` again, then use **Update** in the panel or `php artisan plugin:update`. The data stays in place, and new migrations are run.

::: tip On your own site
The site already uses the plugin from your folder. To try the ZIP there, remove the link first, and keep the notices: `php artisan plugin:uninstall acme/board --keep-data`. Your folder is not touched.
:::

## Next

- [Admin pages](./admin-pages): what a page can use from the panel, libraries, styles.
- [Reference](./reference): every field of `plugin.json`, the events, the settings, the commands.
