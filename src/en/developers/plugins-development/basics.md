---
layout: doc
---

# Basics

A Creopse plugin encapsulates additional functionality (Laravel classes, routes, migrations, configuration, optionally a frontend part) in an isolated, independently installable way, without touching the core of the host application.

::: tip Start from a template
Do not start from an empty folder: [plugin-laravel-template](https://github.com/creopse/plugin-laravel-template) has the structure described below, its tests, and the script that makes the `.zip`. To add pages to the admin panel, see [Admin pages](./admin-pages). The `plugin:make-*` commands (see further down) generate classes **inside** an already-existing plugin.
:::

## Structure of a plugin

A plugin lives in `storage/plugins/{vendor}-{name}/` on the host application, and must contain at least a `plugin.json` file at its root:

```json
{
  "id": "vendor/plugin-name",
  "version": "1.0.0",
  "plugin": "Vendor\\PluginName\\PluginNamePlugin",
  "autoload": {
    "psr-4": {
      "Vendor\\PluginName\\": "src/"
    }
  }
}
```

- **`id`**, **`version`**, **`plugin`** are required — their absence throws an exception at load time.
- **`plugin`** is the fully qualified class name that acts as the entry point (see [The `PluginInterface` contract](#the-plugininterface-contract) below).
- **`autoload.psr-4`** declares the namespace → plugin folder mapping; it's dynamically registered on the host application's Composer autoloader at load time — no separate `composer.json` is needed at the plugin level.
- A plugin can bundle its own third-party dependencies in a local `vendor/` (typically sealed with [PHP-Scoper](https://github.com/humbug/php-scoper) to avoid version conflicts with the host); if present, its `vendor/autoload.php` is loaded automatically.
- A plugin can also bundle a frontend part, deployed to `public/creopse/plugins/{id}/` on install — this integrates with the admin interface, not the public site's rendering (which stays driven by the template's [sections and widgets](../development/sections-widgets)). An optional `frontend_dev_url` field in the manifest lets it point to a frontend dev server while the plugin is being built.

## The `PluginInterface` contract

The class declared in `plugin` must implement `Creopse\Creopse\Contracts\PluginInterface`:

```php
interface PluginInterface
{
    public function getId(): string;

    public function getVersion(): string;

    // Other plugins it needs: ['vendor/other-plugin' => '^1.2'].
    // The `dependencies` of plugin.json do the same.
    public function getDependencies(): array;

    // Main entry point, called by the plugin manager.
    public function boot(PluginManager $manager): void;
}
```

## What you can do inside `boot()`

The `PluginManager` received as a parameter exposes the following methods to integrate with the host application:

| Method | Role |
| --- | --- |
| `registerRoutes(string $path)` | Registers a route file (`api` group), once the application has booted. They share the request limit of the Creopse API, and those behind `auth` refuse a disabled account. |
| `registerMigrations(string $path)` | Adds a migrations folder specific to the plugin. |
| `registerConfig(string $key, string $path)` | Merges a plugin config file into the application's config. |
| `addHook(string $event, callable $callback)` | Listens to an application event (`Event::listen`). |
| `registerPermissions(array $permissions)` | Declares the plugin's own named permissions (`[['name' => 'vendor.some-permission', 'display_name' => ..., 'description' => ...]]`), synced into the same table as the core's permissions once the application has booted. A route can then be protected with the standard `permission:vendor.some-permission` middleware, and the permission appears in `GET /permissions` and the admin interface's Roles screen next to the core ones. Uninstalling the plugin removes the permissions it brought. |

## Versions and dependencies

```json
{
  "dependencies": { "vendor/other-plugin": "^1.2" },
  "extra": { "min-core-version": "0.4.0" }
}
```

- **`extra.min-core-version`** — a site with an older Creopse refuses to install, update or enable the plugin.
- **`dependencies`** — [Composer constraints](https://getcomposer.org/doc/articles/versions.md). The plugin can only be enabled once those it needs run in a version that suits it, and they start before it. While it is active, they cannot be disabled, uninstalled, or updated to a version that does not suit it.

## When a plugin fails

A plugin that breaks while it starts does not take the site down:

- an **exception**, in `boot()` or in a routes file, leaves the plugin out of the request;
- after an error PHP **cannot recover from** (a method missing from a class, for example), one request is lost and the plugin is disabled. This also happens while you develop: fix the error, then enable it again.

The **Plugins** screen gives the reason in both cases. What the plugin does later, in its controllers or its listeners, is not covered.

## Generating classes inside a plugin

Once the folder and `plugin.json` are in place, a family of Artisan commands generates common classes **inside the targeted plugin** (the folder must already exist):

| Command | Generates into | Type |
| --- | --- | --- |
| `plugin:make-model {plugin} {Name} [--migration]` | `src/Models` | Eloquent model (`--migration` also creates the associated migration) |
| `plugin:make-controller {plugin} {Name} [--resource]` | `src/Http/Controllers` | Controller (`--resource` for an API resource controller) |
| `plugin:make-request {plugin} {Name}` | `src/Http/Requests` | Form request |
| `plugin:make-event {plugin} {Name}` | `src/Events` | Event |
| `plugin:make-listener {plugin} {Name} [--event=] [--queued]` | `src/Listeners` | Listener |
| `plugin:make-job {plugin} {Name} [--sync]` | `src/Jobs` | Job (queued by default, `--sync` for a synchronous job) |
| `plugin:make-seeder {plugin} {Name}` | `database/seeders` | Seeder |
| `plugin:make-migration {plugin} {name} [--create=table]` | `database/migrations` | Migration |

```bash
php artisan plugin:make-model vendor/plugin-name Post --migration
php artisan plugin:make-controller vendor/plugin-name PostController --resource
php artisan plugin:make-event vendor/plugin-name PostPublished
```

The target namespace is derived from the `autoload.psr-4` root in `plugin.json`, overridable with `--namespace`.

## Listing, installing, and managing plugins

The full lifecycle (install, update, enable/disable, uninstall) goes through the [API](../development/api-endpoints#plugins) and the [admin interface](../admin-panel/plugins), not Artisan commands:

- **Install** — a `.zip` containing `plugin.json`, a `backend/` folder (→ `storage/plugins/{id}/`) and/or `frontend/` (→ `public/creopse/plugins/{id}/`). PHP files with a syntax error are refused first. The plugin's migrations run automatically; on failure, they are undone and the deployed folders are removed. An installed plugin is **not** enabled automatically.
- **Update** — same flow. The new folders take the place of the former ones; if anything fails, the migrations of the update are undone and the former version comes back. A disabled plugin stays disabled.
- **Enable/disable** — flips a simple flag, no files touched. The plugin is tried first when it is enabled. A route cache (`php artisan route:cache`) is cleared: write it again afterwards.
- **Uninstall** — rolls back the plugin's migrations, then deletes its permissions and its folders.
