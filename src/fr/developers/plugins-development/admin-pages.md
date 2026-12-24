---
layout: doc
---

# Pages d'administration

Un plugin peut ajouter des pages à l'administration, un bloc au tableau de bord et un onglet aux paramètres. Ils s'écrivent en **Vue** ou en **React**, dans un projet séparé de la partie Laravel :

- [plugin-vue-template](https://github.com/creopse/plugin-vue-template)
- [plugin-react-template](https://github.com/creopse/plugin-react-template)

Le build produit des modules JavaScript natifs, que l'administration importe directement. Un plugin en Vue et un autre en React cohabitent dans la même administration.

## Déclarer les pages

Tout part de `manifest.jsonc`. Il n'y a rien à changer dans `vite.config.ts` pour ajouter une page.

```jsonc
{
  "id": "vendor/plugin-name", // Le même que dans le plugin.json de la partie Laravel
  "pages": [
    {
      "name": "Home",
      "path": "/home",
      "title": { "en": "Home", "fr": "Accueil" },
      "module": "./src/pages/Home.vue",
      "icon": "carbon:home"
    }
  ],
  "navIcon": "carbon:3d-mpr-toggle",
  "indexPageName": "Home",
  "dashboard": { "module": "./src/components/Dashboard.vue" },
  "settings": { "module": "./src/components/Settings.vue" },
  "development": { "host": "localhost", "port": 2161, "ssl": false }
}
```

`src/setup.ts` exporte `initPlugin(core)`, appelée une fois à l'ouverture de l'administration. C'est là que le plugin enregistre ses textes :

```ts
export function initPlugin({ i18n }: CoreBridge) {
  i18n.register({ fr, en })
}
```

## Utiliser l'administration

`useCoreBridge()` donne accès aux données de l'administration, à son API, à ses textes, à son routeur et à ses stores :

```ts
import { useCoreBridge } from '@creopse/bridge/vue' // ou /react

const { api, i18n, router, helpers, stores, sharedData } = useCoreBridge()
```

Les textes d'un plugin n'appartiennent qu'à lui : une clé qui existe aussi dans l'administration ou dans un autre plugin ne pose pas de problème.

## Bibliothèques

Importez-les normalement. Celles-ci sont fournies par l'administration, et ne sont donc pas dans votre build :

| Vue | React | Les deux |
| --- | --- | --- |
| `vue`, `pinia`, `naive-ui`, `@ckeditor/ckeditor5-vue`, `@creopse/bridge/vue` | `react`, `react-dom`, `zustand`, `@ckeditor/ckeditor5-react`, `@creopse/bridge/react` | `ckeditor5` |

Tout le reste est inclus dans le plugin. Pour avoir votre propre copie d'une bibliothèque fournie : `CreopseVuePlugin({ ownLibraries: ['naive-ui'] })`.

Le build note les versions avec lesquelles il a été fait. Si l'administration est trop ancienne ou trop récente, un message le dit à la place de la page.

## Styles

Écrivez du CSS ou des classes UnoCSS librement : le build les limite à vos pages et blocs, et aux fenêtres et menus qu'ils ouvrent. Ils ne changent rien au reste de l'administration.

## Développer

Une page de plugin s'affiche dans l'administration, pas toute seule. Une seule fois, sur un site local :

1. Reliez la partie Laravel au site, puis lancez ses migrations si elle en a :

   ```bash
   ln -s /chemin/vers/plugin-laravel /chemin/vers/site/storage/plugins/vendor-plugin-name
   ```

2. Activez le plugin dans la page **Extensions** de l'administration.

Lancez ensuite `pnpm dev` dans le projet des pages : l'administration les prend sur ce serveur, et vos modifications s'affichent aussitôt. L'adresse est le champ `frontend_dev_url` du `plugin.json`.

::: warning HTTPS
Safari refuse qu'un site en HTTPS charge un serveur en HTTP, même local. Mettez alors `ssl` à `true` dans `manifest.jsonc`, `https://` dans `frontend_dev_url`, et ouvrez une fois l'adresse du serveur pour accepter son certificat.
:::

## Distribuer

1. `pnpm build` dans le projet des pages.
2. Remplacez le dossier `frontend/` de la partie Laravel par celui qui vient d'être produit.
3. `composer build` : le `.zip` est dans `dist/`.

Il s'installe depuis la page [Extensions](../admin-panel/plugins).

## Quand une page ne s'affiche pas

Une page ou un bloc en erreur affiche un message à sa place, et le reste de l'administration continue de fonctionner. L'erreur complète est dans la console du navigateur.
