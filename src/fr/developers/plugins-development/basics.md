---
layout: doc
---

# Les bases

Un plugin Creopse encapsule une fonctionnalité additionnelle (classes Laravel, routes, migrations, configuration, éventuellement une partie frontend) de façon isolée et installable indépendamment, sans toucher au cœur de l'application hôte.

::: tip Partir d'un modèle
Ne partez pas d'un dossier vide : [plugin-laravel-template](https://github.com/creopse/plugin-laravel-template) contient la structure décrite ci-dessous, ses tests et le script qui fabrique le `.zip`. Pour ajouter des pages à l'administration, voir [Pages d'administration](./admin-pages). Les commandes `plugin:make-*` (voir plus bas) génèrent des classes **à l'intérieur** d'un plugin déjà existant.
:::

## Structure d'un plugin

Un plugin vit dans `storage/plugins/{vendor}-{name}/` sur l'application hôte, et doit contenir au minimum un fichier `plugin.json` à sa racine :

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

- **`id`**, **`version`**, **`plugin`** sont obligatoires — leur absence lève une exception au chargement.
- **`plugin`** est le nom pleinement qualifié de la classe qui sert de point d'entrée (voir [Le contrat `PluginInterface`](#le-contrat-plugininterface) ci-dessous).
- **`autoload.psr-4`** déclare le mapping namespace → dossier du plugin ; il est enregistré dynamiquement sur l'autoloader Composer de l'application hôte au chargement — pas besoin d'un `composer.json` séparé au niveau du plugin.
- Un plugin peut embarquer ses propres dépendances tierces dans un `vendor/` local (généralement scellé avec [PHP-Scoper](https://github.com/humbug/php-scoper) pour éviter les conflits de version avec l'hôte) ; s'il existe, son `vendor/autoload.php` est chargé automatiquement.
- Un plugin peut aussi embarquer une partie frontend, déployée dans `public/creopse/plugins/{id}/` lors de l'installation — cette partie s'intègre à l'interface d'administration, pas au rendu du site public (qui reste piloté par les [sections et widgets](../development/sections-widgets) du template). Un champ optionnel `frontend_dev_url` dans le manifeste permet de pointer vers un serveur de développement frontend pendant que le plugin est en cours de construction.

## Le contrat `PluginInterface`

La classe déclarée dans `plugin` doit implémenter `Creopse\Creopse\Contracts\PluginInterface` :

```php
interface PluginInterface
{
    public function getId(): string;

    public function getVersion(): string;

    // Les autres plugins dont il a besoin : ['vendor/other-plugin' => '^1.2'].
    // Les `dependencies` du plugin.json ont le même effet.
    public function getDependencies(): array;

    // Point d'entrée principal, appelé par le gestionnaire de plugins.
    public function boot(PluginManager $manager): void;
}
```

## Ce qu'on peut faire dans `boot()`

Le `PluginManager` reçu en paramètre expose les méthodes suivantes pour s'intégrer à l'application hôte :

| Méthode | Rôle |
| --- | --- |
| `registerRoutes(string $path)` | Enregistre un fichier de routes (groupe `api`), une fois l'application démarrée. Elles partagent la limite de requêtes de l'API de Creopse, et celles protégées par `auth` refusent un compte désactivé. |
| `registerMigrations(string $path)` | Ajoute un dossier de migrations propre au plugin. |
| `registerConfig(string $key, string $path)` | Fusionne un fichier de configuration du plugin dans la config de l'application. |
| `addHook(string $event, callable $callback)` | Écoute un événement de l'application (`Event::listen`). |
| `registerPermissions(array $permissions)` | Déclare les permissions propres au plugin (`[['name' => 'vendor.some-permission', 'display_name' => ..., 'description' => ...]]`), synchronisées dans la même table que les permissions du cœur une fois l'application démarrée. Une route peut ensuite être protégée avec le middleware standard `permission:vendor.some-permission`, et la permission apparaît dans `GET /permissions` et dans l'écran Rôles de l'administration à côté de celles du cœur. Désinstaller le plugin supprime les permissions qu'il a apportées. |

## Versions et dépendances

```json
{
  "dependencies": { "vendor/other-plugin": "^1.2" },
  "extra": { "min-core-version": "0.4.0" }
}
```

- **`extra.min-core-version`** — un site dont Creopse est plus ancien refuse d'installer, de mettre à jour ou d'activer le plugin.
- **`dependencies`** — des [contraintes Composer](https://getcomposer.org/doc/articles/versions.md). Le plugin ne peut être activé qu'une fois que ceux dont il a besoin fonctionnent, dans une version qui convient, et ils démarrent avant lui. Tant qu'il est actif, ils ne peuvent être ni désactivés, ni désinstallés, ni mis à jour vers une version qui ne convient pas.

## Quand un plugin échoue

Un plugin qui échoue à son démarrage ne bloque pas le site :

- une **exception**, dans `boot()` ou dans un fichier de routes, écarte le plugin de la requête ;
- après une erreur dont PHP **ne peut pas se remettre** (une méthode absente d'une classe, par exemple), une requête est perdue et le plugin est désactivé. Cela arrive aussi pendant le développement : corrigez l'erreur, puis réactivez-le.

L'écran **Extensions** donne la raison dans les deux cas. Ce que le plugin fait ensuite, dans ses contrôleurs ou ses listeners, n'est pas couvert.

## Générer des classes à l'intérieur d'un plugin

Une fois le dossier et le `plugin.json` en place, une famille de commandes Artisan génère les classes courantes **dans le plugin ciblé** (le dossier doit déjà exister) :

| Commande | Génère dans | Type |
| --- | --- | --- |
| `plugin:make-model {plugin} {Name} [--migration]` | `src/Models` | Modèle Eloquent (option `--migration` pour créer la migration associée) |
| `plugin:make-controller {plugin} {Name} [--resource]` | `src/Http/Controllers` | Contrôleur (option `--resource` pour un contrôleur API ressource) |
| `plugin:make-request {plugin} {Name}` | `src/Http/Requests` | Form Request |
| `plugin:make-event {plugin} {Name}` | `src/Events` | Événement |
| `plugin:make-listener {plugin} {Name} [--event=] [--queued]` | `src/Listeners` | Listener |
| `plugin:make-job {plugin} {Name} [--sync]` | `src/Jobs` | Job (en queue par défaut, `--sync` pour un job synchrone) |
| `plugin:make-seeder {plugin} {Name}` | `database/seeders` | Seeder |
| `plugin:make-migration {plugin} {name} [--create=table]` | `database/migrations` | Migration |

```bash
php artisan plugin:make-model vendor/plugin-name Post --migration
php artisan plugin:make-controller vendor/plugin-name PostController --resource
php artisan plugin:make-event vendor/plugin-name PostPublished
```

Le namespace cible est déduit de la racine `autoload.psr-4` du `plugin.json`, personnalisable via `--namespace`.

## Lister, installer et gérer les plugins

Le cycle de vie complet (installation, mise à jour, activation, désinstallation) passe par l'[API](../development/api-endpoints#plugins) et l'[interface d'administration](../admin-panel/plugins), pas par des commandes Artisan :

- **Installation** — un `.zip` contenant `plugin.json`, un dossier `backend/` (→ `storage/plugins/{id}/`) et/ou `frontend/` (→ `public/creopse/plugins/{id}/`). Les fichiers PHP avec une erreur de syntaxe sont d'abord refusés. Les migrations du plugin sont exécutées automatiquement ; en cas d'échec, elles sont annulées et les dossiers déployés sont supprimés. Un plugin installé n'est **pas** activé automatiquement.
- **Mise à jour** — même flux. Les nouveaux dossiers prennent la place des anciens ; en cas d'échec, les migrations de la mise à jour sont annulées et l'ancienne version revient. Un plugin désactivé le reste.
- **Activation/désactivation** — bascule un simple indicateur, sans toucher aux fichiers. À l'activation, le plugin est d'abord essayé. Le cache des routes (`php artisan route:cache`) est vidé : recréez-le ensuite.
- **Désinstallation** — annule les migrations du plugin, puis supprime ses permissions et ses dossiers.
