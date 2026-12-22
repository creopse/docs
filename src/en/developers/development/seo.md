---
layout: doc
---

# Search engines

Since 0.3, Creopse gives the search engines and the social networks what they read first. There is nothing to configure.

## Sitemap

`/sitemap.xml` lists:

- the pages the menus lead to, if the menu item is active;
- the published articles, the active categories, the used tags and the active items of content models, when a [permalink](./permalinks) with a page leads to them.

`/robots.txt` gives the address of this sitemap. You can also declare it in the Google Search Console.

To write your own rules, create `public/robots.txt` or `public/sitemap.xml`: your file replaces the one of Creopse.

## Page tags

The `creopse::head` view writes the description, the canonical address, the Open Graph and Twitter tags, and the structured data (`Article` for an article, `WebSite` for the home page). `resources/views/app.blade.php` includes it:

```blade
@include('creopse::head')
```

The values come from the displayed content, and otherwise from the site information entered in the admin panel (name, description, icon).

::: warning
The content itself is displayed by JavaScript. Google reads it, with a delay; other search engines and most AI crawlers only read the tags above.
:::
