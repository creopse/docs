---
layout: doc
---

# Admin pages

A plugin can add pages to the admin panel, a block to the dashboard and a tab to the settings. They are written in **Vue** or **React**, in a project of their own, apart from the Laravel part:

- [plugin-vue-template](https://github.com/creopse/plugin-vue-template)
- [plugin-react-template](https://github.com/creopse/plugin-react-template)

The build makes native JavaScript modules, which the panel imports directly. A Vue plugin and a React one live together in the same panel.

## Declaring the pages

Everything starts from `manifest.jsonc`. There is nothing to change in `vite.config.ts` to add a page.

```jsonc
{
  "id": "vendor/plugin-name", // The one of the plugin.json of the Laravel part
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

`src/setup.ts` exports `initPlugin(core)`, called once when the panel opens. This is where the plugin registers its texts:

```ts
export function initPlugin({ i18n }: CoreBridge) {
  i18n.register({ fr, en })
}
```

## Using the panel

`useCoreBridge()` gives the data of the panel, its API, its texts, its router and its stores:

```ts
import { useCoreBridge } from '@creopse/bridge/vue' // or /react

const { api, i18n, router, helpers, stores, sharedData } = useCoreBridge()
```

The texts of a plugin are its own: a key also used by the panel or by another plugin is not a problem.

## Libraries

Import them as usual. These are given by the panel, and so are not in your build:

| Vue | React | Both |
| --- | --- | --- |
| `vue`, `pinia`, `naive-ui`, `@ckeditor/ckeditor5-vue`, `@creopse/bridge/vue` | `react`, `react-dom`, `zustand`, `@ckeditor/ckeditor5-react`, `@creopse/bridge/react` | `ckeditor5` |

Anything else is built into the plugin. To have your own copy of a given library: `CreopseVuePlugin({ ownLibraries: ['naive-ui'] })`.

The build writes the versions it was made with. When the panel is too old or too new, a message says so in place of the page.

## Styles

Write CSS and UnoCSS classes freely: the build limits them to your pages and blocks, and to the windows and menus that they open. They change nothing in the rest of the panel.

## Developing

The page of a plugin shows inside the panel, not on its own. Once, on a local site:

1. Link the Laravel part into the site, then run its migrations if it has any:

   ```bash
   ln -s /path/to/plugin-laravel /path/to/site/storage/plugins/vendor-plugin-name
   ```

2. Enable the plugin in the **Plugins** page of the panel.

Then run `pnpm dev` in the project of the pages: the panel takes them from this server, and your changes show at once. The address is the `frontend_dev_url` field of `plugin.json`.

::: warning HTTPS
Safari does not let a site in HTTPS load a server in HTTP, even a local one. Set `ssl` to `true` in `manifest.jsonc`, `https://` in `frontend_dev_url`, and open the address of the server once to accept its certificate.
:::

## Distributing

1. `pnpm build` in the project of the pages.
2. Replace the `frontend/` folder of the Laravel part with the one just made.
3. `composer build`: the `.zip` is in `dist/`.

It is installed from the [Plugins](../admin-panel/plugins) page.

## When a page does not show

A page or a block that fails shows a message in its place, and the rest of the panel keeps working. The full error is in the console of the browser.
