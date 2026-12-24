---
layout: doc
---

# Pages d'administration d'un plugin

Un plugin peut ajouter des pages à l'administration, un bloc au tableau de bord et un écran aux paramètres. Ils s'écrivent en **Vue** ou en **React**, dans son dossier `panel/`. Un plugin Vue et un plugin React cohabitent dans la même administration.

`creopse plugin create` met tout cela en place : voir le [guide](./basics).

## Déclarer les pages

Tout est dans `plugin.json`. Il n'y a rien à changer dans `vite.config.ts` pour ajouter une page.

```json
{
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
  "dashboard": { "module": "./panel/components/Dashboard.vue" }
}
```

`module` est le fichier du composant. La page est à l'adresse `/acme-board/notes` de l'administration, et dans son menu pour ceux qui ont la `permission`.

`panel/setup.ts` est facultatif. Son `initPlugin(core)` s'exécute une fois, à l'ouverture de l'administration. C'est là que le plugin enregistre ses textes :

```ts
export function initPlugin({ i18n }: CoreBridge) {
  i18n.register({ fr, en })
}
```

Après un changement dans `plugin.json`, rechargez l'administration.

## Un bloc et un écran de réglages

`dashboard.module` est un composant affiché dans le tableau de bord, sous le nom du plugin.

Pour ses réglages, voyez d'abord les [champs](./reference#reglages) que Creopse dessine lui-même. S'ils ne suffisent pas, `settings.module` affiche un composant à vous dans l'onglet du plugin, sous les champs s'il y en a :

```json
{ "settings": { "fields": [], "module": "./panel/components/Settings.vue" } }
```

## Utiliser l'administration

`useCoreBridge()` donne accès aux données de l'administration, à son API, à ses textes, à son routeur et à ses stores :

```ts
import { useCoreBridge } from '@creopse/bridge/vue' // ou /react

const { api, i18n, router, helpers, stores, sharedData } = useCoreBridge()

const { success, result, error } = await api.request({ url: '/acme/board/notes' })
```

`api` appelle les routes de `routes/api.php` avec la session de l'administration. Les textes d'un plugin n'appartiennent qu'à lui : une clé qui existe aussi dans l'administration ou dans un autre plugin ne pose pas de problème.

`PageLayout`, du même paquet, donne à une page le titre et le bouton de retour de celles de l'administration.

`ContentEditor`, du même paquet aussi, est l'éditeur de texte de l'administration, avec sa médiathèque. Il prend et donne du HTML : `v-model` en Vue, `value` et `onChange` en React.

## Bibliothèques

Importez-les normalement. Celles-ci sont fournies par l'administration, et ne sont donc pas dans votre build :

| Vue | React | Les deux |
| --- | --- | --- |
| `vue`, `pinia`, `naive-ui`, `@creopse/bridge/vue` | `react`, `react-dom`, `zustand`, `@creopse/bridge/react` | `@creopse/bridge/editor` |

Tout le reste est inclus dans le plugin. Pour avoir votre propre copie d'une bibliothèque fournie : `CreopseVuePlugin({ ownLibraries: ['naive-ui'] })`.

Le build note les versions avec lesquelles il a été fait. Si l'administration est trop ancienne ou trop récente, un message le dit à la place de la page.

## Styles

Écrivez du CSS ou des classes UnoCSS librement : le build les limite à vos pages et blocs, et aux fenêtres et menus qu'ils ouvrent. Ils ne changent rien au reste de l'administration.

Pour le thème sombre, écrivez des classes `dark:`, ou `.dark .card` en CSS : elles suivent celui de l'administration.

## Développer

Une page de plugin s'affiche dans l'administration, pas toute seule. `creopse plugin create` relie le plugin à votre site. Pour un plugin obtenu autrement, depuis le dossier du site :

```bash
php artisan plugin:link /chemin/vers/le/plugin
```

Puis `pnpm dev`, dans le dossier du plugin : l'administration prend les pages sur ce serveur, et vos modifications s'affichent aussitôt. Quand il est arrêté, elle affiche le dernier `pnpm build`.

Le serveur prend le port suivant quand le sien est occupé. Pour choisir :

```ts
CreopseVuePlugin({ development: { host: 'localhost', port: 2161, ssl: false } })
```

::: warning HTTPS
Safari refuse qu'un site en HTTPS charge un serveur en HTTP, même local. Mettez alors `ssl` à `true`, et ouvrez une fois l'adresse du serveur pour accepter son certificat.
:::

## Quand une page ne s'affiche pas

Une page ou un bloc en erreur affiche un message à sa place, et le reste de l'administration continue de fonctionner. L'erreur complète est dans la console du navigateur.
