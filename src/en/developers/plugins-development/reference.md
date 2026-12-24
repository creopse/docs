---
layout: doc
---

# Plugin reference

Everything a plugin can declare and do. To write a first one, follow the [guide](./basics).

## `plugin.json`

```json
{
  "id": "acme/board",
  "name": "Notice board",
  "description": { "en": "Notices for everyone", "fr": "Des annonces pour tous" },
  "version": "1.0.0",
  "author": "Acme",
  "plugin": "Acme\\Board\\BoardPlugin",
  "autoload": { "psr-4": { "Acme\\Board\\": "src/" } },
  "dependencies": { "acme/calendar": "^1.2" },
  "extra": { "min-core-version": "0.4.0" },
  "navIcon": "carbon:notebook",
  "indexPageName": "Notes",
  "pages": [
    {
      "name": "Notes",
      "path": "/notes",
      "title": { "en": "Notices", "fr": "Annonces" },
      "icon": "carbon:notebook",
      "permission": "acme-board.manage",
      "module": "./panel/pages/Notes.vue"
    }
  ],
  "dashboard": {
    "permission": "acme-board.manage",
    "module": "./panel/components/Dashboard.vue"
  },
  "settings": {
    "permission": "acme-board.manage",
    "fields": []
  }
}
```

| Field | What it is |
| --- | --- |
| `id` | **Required.** `vendor/plugin-name`, in small letters, digits and hyphens. It never changes. Elsewhere, `/` becomes `-`: `acme-board`. |
| `version` | **Required.** |
| `plugin` | **Required.** The class where it starts. |
| `autoload.psr-4` | The folder of each namespace. |
| `name`, `description` | A text, or one for each language. |
| `dependencies` | The other plugins it needs, with [Composer constraints](https://getcomposer.org/doc/articles/versions.md). |
| `extra.min-core-version` | The oldest Creopse it runs on. |
| `pages` | Its [pages in the admin panel](./admin-pages). |
| `navIcon`, `indexPageName` | Its icon in the menu, from [Icônes](https://icones.js.org), and the page it opens. |
| `dashboard` | Its block in the dashboard. |
| `settings` | Its [settings](#settings). |

`composer package`, `plugin:link` and the installation all check this file, and say what is wrong in it and where.

## Its folders

A class that extends `Creopse\Creopse\Plugin` needs no code for these. Each is optional.

| File or folder | What Creopse does with it |
| --- | --- |
| `routes/api.php` | Its routes, under `/api`. They share the request limit of the Creopse API, and those behind `auth` refuse a disabled account. |
| `routes/web.php` | Its public pages, with the session of the visitor. |
| `database/migrations` | Its tables. Run when it is installed and updated. |
| `resources/views` | `view('acme-board::notices')` |
| `lang` | `__('acme-board::notes.article')` |
| `config/config.php` | `config('acme-board.…')` |

Put the name of the plugin in the addresses of its API and in the names of its tables: they never meet those of another plugin.

## `boot()`

What has no folder is declared in the `boot` method of the class:

```php
class BoardPlugin extends Plugin
{
    public function boot(PluginManager $manager): void
    {
        parent::boot($manager); // The folders above

        $manager->registerCommands([CleanNotices::class]);
    }
}
```

| Method | What it does |
| --- | --- |
| `addHook($event, $listener)` | Runs code when [something happens](#events). |
| `registerPermissions($permissions)` | Adds [permissions](#permissions). |
| `registerSearch($search)` | Adds results to the [search of the panel](#search). |
| `registerCommands($classes)` | Adds commands to `php artisan`. |
| `schedule($tasks)` | Runs [tasks at given times](#scheduled-tasks). |
| `setting($id, $key, $default)` | Reads a [setting](#settings). |
| `isActive($id)` | Says whether another plugin runs. |

The class can also implement `Creopse\Creopse\Contracts\PluginInterface` itself. It then registers its folders with `registerRoutes`, `registerWebRoutes`, `registerMigrations`, `registerViews`, `registerTranslations` and `registerConfig`.

## Events

```php
$manager->addHook(ContentPublishedEvent::class, NotePublishedArticle::class);

$manager->addHook(ContentPublishedEvent::class, function (ContentPublishedEvent $event) {
    if ($event->type === ContentPublishedEvent::ARTICLE) {
        $article = $event->content();
    }
});
```

The listener is a function, or a class with a `handle` method. A class that implements `ShouldQueue` waits its turn in the queue: prefer it for anything slow, such as a call to another service.

An error in a listener is written in the log, and what the user was doing goes on. Only an answer meant for them, such as a `ValidationException`, reaches them.

### Content

In `Creopse\Creopse\Events\Content`:

| Event | When |
| --- | --- |
| `ContentCreatedEvent` | It was just created. |
| `ContentUpdatedEvent` | It was changed. |
| `ContentPublishedEvent` | It became visible on the site. For an article with a date to come, at that date. |
| `ContentUnpublishedEvent` | It is no longer visible. |
| `ContentDeletedEvent` | It was put in the trash, or deleted for good when `$event->permanently` is true. `$event->attributes` holds what it was. |
| `ContentRestoredEvent` | It came back from the trash. |

`$event->type` is `ARTICLE`, `PAGE`, `ITEM` (an item of a content model) or `MEDIA`, constants of the event. `$event->id` is its identifier, and `$event->content()` reads it, or gives `null` when it is gone. Only articles and items are published and unpublished.

They are sent once everything is saved, categories and sections included, whoever makes the change: the panel, a command or a plugin. The articles published by the clock need the [scheduler](../deployment/production) of the server.

### Accounts and comments

| Event | When |
| --- | --- |
| `Events\Auth\UserRegisteredEvent` | Someone creates an account. |
| `Events\Auth\EmailVerifiedEvent`, `AccountActivatedEvent` | An address is confirmed, an account is activated. |
| `Events\Auth\UserLoggedInEvent`, `UserLoggedOutEvent` | Someone signs in or out. |
| `Events\Auth\ProfileCreatedEvent`, `ProfileUpdatedEvent` | A profile is created or changed. |
| `Events\News\CommentCreatedEvent` | Someone comments on an article. |
| `Events\Content\UserEntryEvent` | A visitor sends an entry to a content model. |

Those of Laravel and of your own plugin work the same way.

## Settings

The fields of `settings.fields` make a tab in the **Settings** page. Creopse draws them, checks them and stores them.

```json
{
  "settings": {
    "fields": [
      { "key": "currency", "type": "select", "default": "XOF",
        "label": { "en": "Currency", "fr": "Devise" },
        "options": [
          { "value": "XOF", "label": "CFA franc" },
          { "value": "EUR", "label": "Euro" }
        ] },
      { "key": "apiKey", "type": "secret", "label": "Payment key" }
    ]
  }
}
```

| Field | What it is |
| --- | --- |
| `key` | **Required.** Letters, digits and `_`. |
| `type` | `text` (when absent), `textarea`, `number`, `boolean`, `select`, `color`, `email`, `url` or `secret`. |
| `label`, `help`, `placeholder` | A text, or one for each language. |
| `default` | Its value until someone changes it. |
| `required` | `true` to refuse an empty value. |
| `rules` | More [validation rules of Laravel](https://laravel.com/docs/validation#available-validation-rules), such as `"max:60"`. |
| `options` | For `select`: a list of `{ "value", "label" }`. |

Read them anywhere on the server:

```php
app(PluginManager::class)->setting('acme/board', 'currency');
```

A `secret` is encrypted in the database and **never sent back** to the browser: the panel only knows that it is there. It cannot have a default value, which would be readable in the ZIP. No setting of a plugin is in the public settings of the site: a public page that needs one gives it itself.

The tab is for those who may change the settings of the site, or have `settings.permission`. For a screen of your own under the fields, or without them, add a [`module`](./admin-pages#a-block-and-a-settings-screen).

## Permissions

```php
$manager->registerPermissions([[
    'name' => 'acme-board.manage',
    'display_name' => json_encode(['en' => 'Manage the notices', 'fr' => 'Gérer les annonces']),
]]);
```

They are given in the **Roles** page, next to those of Creopse. The super administrator has them at once. Ask for them in two places:

- the routes, which protect the data: `->middleware(['auth:sanctum', 'permission:acme-board.manage'])`;
- `plugin.json`, for the pages, the dashboard block and the settings. The panel does not show them to the others.

`permission` takes a name, or a list of which one is enough. Without it, a page asks for `manage-content`, the settings for `manage-app-settings`, and the dashboard block is shown to all those who see the dashboard.

## Search

```php
$manager->registerSearch(fn (string $query, $user) => $user->can('acme-board.manage')
    ? Note::where('text', 'like', "%$query%")->limit(5)->get()->map(fn (Note $note) => [
        'title' => $note->text,
        'path' => '/notes',
    ])
    : []);
```

`path` is a page of the plugin. `description` and `icon` are optional. Check the rights of the account: Creopse does not know those of your data. Five results are shown for each plugin.

## Scheduled tasks

```php
$manager->schedule(fn (Schedule $schedule) => $schedule->command('board:clean')->daily());
```

They need the [scheduler](../deployment/production) of the server, as those of Creopse do.

## PHP libraries

`composer require league/csv` in the folder of the plugin, then use it as usual. `composer package` puts it in the ZIP under a name of its own, with [PHP-Scoper](https://github.com/humbug/php-scoper): two plugins can bring two versions of the same library. Laravel and Creopse are those of the site, and are not in the ZIP.

## Managing the plugins of a site

In the [Plugins](../admin-panel/plugins) page, or from the folder of the site:

| Command | What it does |
| --- | --- |
| `plugin:list` | Lists them, with their version and the last error. |
| `plugin:install file.zip` | Installs one and enables it. `--disabled` not to. |
| `plugin:update file.zip` | Puts a new version in place. |
| `plugin:enable acme/board` | Enables it. |
| `plugin:disable acme/board` | Refuses when another plugin needs it, unless `--force`. |
| `plugin:uninstall acme/board` | Erases its data. `--keep-data` leaves its tables, its settings and its permissions for a later installation. |
| `plugin:link ../board` | Uses it from the folder where you write it. |

`creopse plugin install` and the others do the same.

- An installation that fails is undone, and an update that fails brings the former version back.
- PHP files with a syntax error are refused before anything is changed.
- A route cache is cleared when a plugin starts or stops: run `php artisan route:cache` again if you use one.
- The [backups](../deployment/production) hold the files of the plugins with their data. A linked plugin stays in your folder, and is not in them.

## Generating classes

These commands write a class in the folder of the plugin, with its namespace:

| Command | In |
| --- | --- |
| `plugin:make-model acme/board Notice --migration` | `src/Models` |
| `plugin:make-controller acme/board NoticeController --resource` | `src/Http/Controllers` |
| `plugin:make-request acme/board StoreNotice` | `src/Http/Requests` |
| `plugin:make-event acme/board NoticeRead` | `src/Events` |
| `plugin:make-listener acme/board TellTeam --event=… --queued` | `src/Listeners` |
| `plugin:make-job acme/board SendNotices` | `src/Jobs` |
| `plugin:make-seeder acme/board NoticeSeeder` | `database/seeders` |
| `plugin:make-migration acme/board add_date_to_board_notes` | `database/migrations` |

## Versions and dependencies

A site with an older Creopse than `extra.min-core-version` refuses to install, update or enable the plugin.

A plugin is only enabled once those of its `dependencies` run in a version that suits it, and they start before it. While it runs, they cannot be disabled, uninstalled, or updated to a version that does not suit it.

## When a plugin fails

A plugin that breaks while it starts does not take the site down:

- an **exception**, in `boot()` or in a routes file, leaves the plugin out of the request;
- after an error PHP **cannot recover from** (a method missing from a class, for example), one request is lost and the plugin is disabled. This also happens while you write it: fix the error, then enable it again.

The **Plugins** page and `plugin:list` give the reason. What the plugin does later, in its controllers, is not covered.
