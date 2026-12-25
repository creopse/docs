---
layout: doc
---

# Admin pages of a plugin

A plugin can add pages to the admin panel, a block to the dashboard and a screen to the settings. They are written in **Vue** or **React**, in its `panel/` folder. A Vue plugin and a React one live together in the same panel.

`creopse plugin create` sets all this up: see the [guide](./basics).

## Declaring the pages

Everything is in `plugin.json`. There is nothing to change in `vite.config.ts` to add a page.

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

`module` is the file of the component. The page is at `/acme-board/notes` in the panel, and in its menu for those who have the `permission`.

`panel/setup.ts` is optional. Its `initPlugin(core)` runs once, when the panel opens. This is where the plugin registers its texts:

```ts
export function initPlugin({ i18n }: CoreBridge) {
  i18n.register({ fr, en })
}
```

After a change in `plugin.json`, reload the panel.

## A block and a settings screen

`dashboard.module` is a component shown in the dashboard, under the name of the plugin.

For its settings, first see the [fields](./reference#settings) that Creopse draws by itself. When they are not enough, `settings.module` shows a component of your own in the tab of the plugin, under the fields if there are any:

```json
{ "settings": { "fields": [], "module": "./panel/components/Settings.vue" } }
```

## Using the panel

`useCoreBridge()` gives the data of the panel, its API, its texts, its router and its stores:

```ts
import { useCoreBridge } from '@creopse/bridge/vue' // or /react

const { api, i18n, router, helpers, stores, sharedData } = useCoreBridge()

const { success, result, error } = await api.request({ url: '/acme/board/notes' })
```

`api` calls the routes of `routes/api.php` with the session of the panel. The texts of a plugin are its own: a key also used by the panel or by another plugin is not a problem.

`PageLayout`, from the same package, gives a page the title and the back button of those of the panel.

`ContentEditor`, from the same package too, is the text editor of the panel, with its media library. It takes and gives HTML: `v-model` in Vue, `value` and `onChange` in React.

## Libraries

Import them as usual. These are given by the panel, and so are not in your build:

| Vue | React | Both |
| --- | --- | --- |
| `vue`, `pinia`, `naive-ui`, `@creopse/bridge/vue` | `react`, `react-dom`, `zustand`, `@creopse/bridge/react` | `@creopse/bridge/editor` |

Anything else is built into the plugin. To have your own copy of a given library: `CreopseVuePlugin({ ownLibraries: ['naive-ui'] })`.

The site must have these libraries in the same version or a later one, or the panel does not open the plugin, and says which one is missing. `@creopse/bridge` counts by its second number: a plugin built with 0.6 needs Creopse 0.5, and one built with 0.5 runs on Creopse 0.4 and later. A new plugin starts with 0.5: to use `ContentEditor`, take `"@creopse/bridge": "^0.6.0"` in `package.json` and set `extra.min-core-version` to `0.5.0`.

The build writes the versions it was made with. When the panel is too old or too new, a message says so in place of the page.

## Styles

Write CSS and UnoCSS classes freely: the build limits them to your pages and blocks, and to the windows and menus that they open. They change nothing in the rest of the panel.

For the dark theme, write `dark:` classes, or `.dark .card` in CSS: they follow the panel.

## Developing

The page of a plugin shows inside the panel, not on its own. `creopse plugin create` links the plugin to your site. For a plugin that you got otherwise, from the folder of the site:

```bash
php artisan plugin:link /path/to/the/plugin
```

Then `pnpm dev`, in the folder of the plugin: the panel takes the pages from this server, and your changes show at once. When it is stopped, the panel shows the last `pnpm build`.

The server takes the next port when its own is not free. To choose:

```ts
CreopseVuePlugin({ development: { host: 'localhost', port: 2161, ssl: false } })
```

::: warning HTTPS
Safari does not let a site in HTTPS load a server in HTTP, even a local one. Set `ssl` to `true`, and open the address of the server once to accept its certificate.
:::

## When a page does not show

A page or a block that fails shows a message in its place, and the rest of the panel keeps working. The full error is in the console of the browser.
