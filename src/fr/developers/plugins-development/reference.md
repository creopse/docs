---
layout: doc
---

# Référence des plugins

Tout ce qu'un plugin peut déclarer et faire. Pour en écrire un premier, suivez le [guide](./basics).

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

| Champ | Ce que c'est |
| --- | --- |
| `id` | **Obligatoire.** `vendor/plugin-name`, en minuscules, chiffres et tirets. Il ne change jamais. Ailleurs, `/` devient `-` : `acme-board`. |
| `version` | **Obligatoire.** |
| `plugin` | **Obligatoire.** La classe où il démarre. |
| `autoload.psr-4` | Le dossier de chaque namespace. |
| `name`, `description` | Un texte, ou un par langue. |
| `dependencies` | Les autres plugins dont il a besoin, avec des [contraintes Composer](https://getcomposer.org/doc/articles/versions.md). |
| `extra.min-core-version` | Le plus ancien Creopse sur lequel il fonctionne. |
| `pages` | Ses [pages d'administration](./admin-pages). |
| `navIcon`, `indexPageName` | Son icône dans le menu, prise sur [Icônes](https://icones.js.org), et la page qu'elle ouvre. |
| `dashboard` | Son bloc dans le tableau de bord. |
| `settings` | Ses [réglages](#reglages). |

`composer package`, `plugin:link` et l'installation vérifient tous ce fichier, et disent ce qui n'y va pas et à quel endroit.

## Ses dossiers

Une classe qui étend `Creopse\Creopse\Plugin` n'a besoin d'aucun code pour ceux-ci. Chacun est facultatif.

| Fichier ou dossier | Ce que Creopse en fait |
| --- | --- |
| `routes/api.php` | Ses routes, sous `/api`. Elles partagent la limite de requêtes de l'API de Creopse, et celles derrière `auth` refusent un compte désactivé. |
| `routes/web.php` | Ses pages publiques, avec la session du visiteur. |
| `database/migrations` | Ses tables. Lancées à l'installation et à la mise à jour. |
| `resources/views` | `view('acme-board::notices')` |
| `lang` | `__('acme-board::notes.article')` |
| `config/config.php` | `config('acme-board.…')` |

Mettez le nom du plugin dans les adresses de son API et dans les noms de ses tables : ils ne rencontreront jamais ceux d'un autre.

## `boot()`

Ce qui n'a pas de dossier se déclare dans la méthode `boot` de la classe :

```php
class BoardPlugin extends Plugin
{
    public function boot(PluginManager $manager): void
    {
        parent::boot($manager); // Les dossiers ci-dessus

        $manager->registerCommands([CleanNotices::class]);
    }
}
```

| Méthode | Ce qu'elle fait |
| --- | --- |
| `addHook($event, $listener)` | Exécute du code quand [quelque chose se passe](#evenements). |
| `registerPermissions($permissions)` | Ajoute des [permissions](#permissions). |
| `registerSearch($search)` | Ajoute des résultats à la [recherche de l'administration](#recherche). |
| `registerCommands($classes)` | Ajoute des commandes à `php artisan`. |
| `schedule($tasks)` | Lance des [tâches à heure fixe](#taches-planifiees). |
| `setting($id, $key, $default)` | Lit un [réglage](#reglages). |
| `isActive($id)` | Dit si un autre plugin fonctionne. |

La classe peut aussi implémenter elle-même `Creopse\Creopse\Contracts\PluginInterface`. Elle enregistre alors ses dossiers avec `registerRoutes`, `registerWebRoutes`, `registerMigrations`, `registerViews`, `registerTranslations` et `registerConfig`.

## Événements

```php
$manager->addHook(ContentPublishedEvent::class, NotePublishedArticle::class);

$manager->addHook(ContentPublishedEvent::class, function (ContentPublishedEvent $event) {
    if ($event->type === ContentPublishedEvent::ARTICLE) {
        $article = $event->content();
    }
});
```

Le listener est une fonction, ou une classe avec une méthode `handle`. Une classe qui implémente `ShouldQueue` attend son tour dans la file : préférez-la pour tout ce qui est lent, comme un appel à un autre service.

Une erreur dans un listener est écrite dans le journal, et ce que faisait l'utilisateur continue. Seule une réponse qui lui est destinée, comme une `ValidationException`, lui parvient.

### Contenu

Dans `Creopse\Creopse\Events\Content` :

| Événement | Quand |
| --- | --- |
| `ContentCreatedEvent` | Il vient d'être créé. |
| `ContentUpdatedEvent` | Il a été modifié. |
| `ContentPublishedEvent` | Il est devenu visible sur le site. Pour un article daté dans le futur, à cette date. |
| `ContentUnpublishedEvent` | Il n'est plus visible. |
| `ContentDeletedEvent` | Il a été mis à la corbeille, ou supprimé pour de bon si `$event->permanently` est vrai. `$event->attributes` contient ce qu'il était. |
| `ContentRestoredEvent` | Il est revenu de la corbeille. |

`$event->type` vaut `ARTICLE`, `PAGE`, `ITEM` (un élément d'un modèle de contenu) ou `MEDIA`, des constantes de l'événement. `$event->id` est son identifiant, et `$event->content()` le lit, ou donne `null` s'il n'existe plus. Seuls les articles et les éléments sont publiés et dépubliés.

Ils sont envoyés une fois que tout est enregistré, catégories et sections comprises, quel que soit l'auteur du changement : l'administration, une commande ou un plugin. Les articles publiés par l'horloge ont besoin du [planificateur](../deployment/production) du serveur.

### Comptes et commentaires

| Événement | Quand |
| --- | --- |
| `Events\Auth\UserRegisteredEvent` | Quelqu'un crée un compte. |
| `Events\Auth\EmailVerifiedEvent`, `AccountActivatedEvent` | Une adresse est confirmée, un compte est activé. |
| `Events\Auth\UserLoggedInEvent`, `UserLoggedOutEvent` | Quelqu'un se connecte ou se déconnecte. |
| `Events\Auth\ProfileCreatedEvent`, `ProfileUpdatedEvent` | Un profil est créé ou modifié. |
| `Events\News\CommentCreatedEvent` | Quelqu'un commente un article. |
| `Events\Content\UserEntryEvent` | Un visiteur envoie une entrée à un modèle de contenu. |

Ceux de Laravel et de votre propre plugin fonctionnent de la même façon.

## Réglages

Les champs de `settings.fields` font un onglet dans la page **Paramètres**. Creopse les dessine, les vérifie et les enregistre.

```json
{
  "settings": {
    "fields": [
      { "key": "currency", "type": "select", "default": "XOF",
        "label": { "en": "Currency", "fr": "Devise" },
        "options": [
          { "value": "XOF", "label": "Franc CFA" },
          { "value": "EUR", "label": "Euro" }
        ] },
      { "key": "apiKey", "type": "secret", "label": "Clé de paiement" }
    ]
  }
}
```

| Champ | Ce que c'est |
| --- | --- |
| `key` | **Obligatoire.** Lettres, chiffres et `_`. |
| `type` | `text` (en son absence), `textarea`, `number`, `boolean`, `select`, `color`, `email`, `url` ou `secret`. |
| `label`, `help`, `placeholder` | Un texte, ou un par langue. |
| `default` | Sa valeur tant que personne ne la change. |
| `required` | `true` pour refuser une valeur vide. |
| `rules` | D'autres [règles de validation de Laravel](https://laravel.com/docs/validation#available-validation-rules), comme `"max:60"`. |
| `options` | Pour `select` : une liste de `{ "value", "label" }`. |

Lisez-les n'importe où sur le serveur :

```php
app(PluginManager::class)->setting('acme/board', 'currency');
```

Un `secret` est chiffré dans la base et **n'est jamais renvoyé** au navigateur : l'administration sait seulement qu'il est là. Il ne peut pas avoir de valeur par défaut, qui serait lisible dans le ZIP. Aucun réglage de plugin n'est dans les réglages publics du site : une page publique qui en a besoin le donne elle-même.

L'onglet est réservé à ceux qui peuvent changer les paramètres du site, ou qui ont `settings.permission`. Pour un écran à vous sous les champs, ou à leur place, ajoutez un [`module`](./admin-pages#un-bloc-et-un-ecran-de-reglages).

## Permissions

```php
$manager->registerPermissions([[
    'name' => 'acme-board.manage',
    'display_name' => json_encode(['en' => 'Manage the notices', 'fr' => 'Gérer les annonces']),
]]);
```

Elles se donnent dans la page **Rôles**, à côté de celles de Creopse. Le super administrateur les a tout de suite. Demandez-les à deux endroits :

- les routes, qui protègent les données : `->middleware(['auth:sanctum', 'permission:acme-board.manage'])` ;
- `plugin.json`, pour les pages, le bloc du tableau de bord et les réglages. L'administration ne les montre pas aux autres.

`permission` accepte un nom, ou une liste dont un seul suffit. Sans elle, une page demande `manage-content`, les réglages `manage-app-settings`, et le bloc est montré à tous ceux qui voient le tableau de bord.

## Recherche

```php
$manager->registerSearch(fn (string $query, $user) => $user->can('acme-board.manage')
    ? Note::where('text', 'like', "%$query%")->limit(5)->get()->map(fn (Note $note) => [
        'title' => $note->text,
        'path' => '/notes',
    ])
    : []);
```

`path` est une page du plugin. `description` et `icon` sont facultatifs. Vérifiez les droits du compte : Creopse ne connaît pas ceux de vos données. Cinq résultats sont affichés par plugin.

## Tâches planifiées

```php
$manager->schedule(fn (Schedule $schedule) => $schedule->command('board:clean')->daily());
```

Elles ont besoin du [planificateur](../deployment/production) du serveur, comme celles de Creopse.

## Bibliothèques PHP

`composer require league/csv` dans le dossier du plugin, puis utilisez-la normalement. `composer package` la met dans le ZIP sous un nom à elle, avec [PHP-Scoper](https://github.com/humbug/php-scoper) : deux plugins peuvent apporter deux versions de la même bibliothèque. Laravel et Creopse sont ceux du site, et ne sont pas dans le ZIP.

## Gérer les plugins d'un site

Dans la page [Extensions](../admin-panel/plugins), ou depuis le dossier du site :

| Commande | Ce qu'elle fait |
| --- | --- |
| `plugin:list` | Les liste, avec leur version et la dernière erreur. |
| `plugin:install fichier.zip` | En installe un et l'active. `--disabled` pour ne pas l'activer. |
| `plugin:update fichier.zip` | Met une nouvelle version en place. |
| `plugin:enable acme/board` | L'active. |
| `plugin:disable acme/board` | Refuse si un autre plugin en a besoin, sauf avec `--force`. |
| `plugin:uninstall acme/board` | Efface ses données. `--keep-data` laisse ses tables, ses réglages et ses permissions pour une prochaine installation. |
| `plugin:link ../board` | L'utilise depuis le dossier où vous l'écrivez. |

`creopse plugin install` et les autres font de même.

- Une installation qui échoue est annulée, et une mise à jour qui échoue ramène la version précédente.
- Les fichiers PHP avec une erreur de syntaxe sont refusés avant tout changement.
- Le cache des routes est vidé quand un plugin démarre ou s'arrête : relancez `php artisan route:cache` si vous l'utilisez.
- Les [sauvegardes](../deployment/production) contiennent les fichiers des plugins avec leurs données. Un plugin relié reste dans votre dossier, et n'y est pas.

## Générer des classes

Ces commandes écrivent une classe dans le dossier du plugin, avec son namespace :

| Commande | Dans |
| --- | --- |
| `plugin:make-model acme/board Notice --migration` | `src/Models` |
| `plugin:make-controller acme/board NoticeController --resource` | `src/Http/Controllers` |
| `plugin:make-request acme/board StoreNotice` | `src/Http/Requests` |
| `plugin:make-event acme/board NoticeRead` | `src/Events` |
| `plugin:make-listener acme/board TellTeam --event=… --queued` | `src/Listeners` |
| `plugin:make-job acme/board SendNotices` | `src/Jobs` |
| `plugin:make-seeder acme/board NoticeSeeder` | `database/seeders` |
| `plugin:make-migration acme/board add_date_to_board_notes` | `database/migrations` |

## Versions et dépendances

Un site dont le Creopse est plus ancien que `extra.min-core-version` refuse d'installer, de mettre à jour ou d'activer le plugin.

Un plugin ne s'active que si ceux de ses `dependencies` fonctionnent dans une version qui lui convient, et ils démarrent avant lui. Tant qu'il fonctionne, ils ne peuvent être ni désactivés, ni désinstallés, ni mis à jour vers une version qui ne lui convient pas.

## Quand un plugin échoue

Un plugin qui casse au démarrage n'emporte pas le site :

- une **exception**, dans `boot()` ou dans un fichier de routes, laisse le plugin hors de la requête ;
- après une erreur dont PHP **ne peut pas se remettre** (une méthode absente d'une classe, par exemple), une requête est perdue et le plugin est désactivé. Cela arrive aussi pendant que vous l'écrivez : corrigez l'erreur, puis activez-le de nouveau.

La page **Extensions** et `plugin:list` donnent la raison. Ce que le plugin fait ensuite, dans ses contrôleurs, n'est pas couvert.
