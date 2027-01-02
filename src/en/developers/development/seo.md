---
layout: doc
---

# Search engines

Since 0.3, Creopse gives the search engines and the social networks what they read first. Nothing has to be configured, and the title, the description and the sharing image of each page can be set.

## Sitemap

`/sitemap.xml` lists:

- the pages the menus lead to, if the menu item is active;
- the published articles, the active categories, the used tags and the active items of content models, when a [permalink](./permalinks) with a page leads to them.

`/robots.txt` gives the address of this sitemap. You can also declare it in the Google Search Console.

To write your own rules, create `public/robots.txt` or `public/sitemap.xml`: your file replaces the one of Creopse.

## Hidden pages

A page [hidden from the search engines](../admin-panel/content-management/pages#hide-a-page) is left out of the sitemap, and all its addresses answer with the `X-Robots-Tag: noindex` header. The template has nothing to do. Do not also forbid it in `robots.txt`: the search engines would no longer read this header. If a cache or a proxy serves your pages, it must pass it on.

## Page tags

The `creopse::head` view writes the description, the canonical address, the Open Graph and Twitter tags, and the structured data (`Article` for an article, `WebSite` for the home page). `resources/views/app.blade.php` includes it:

```blade
@include('creopse::head')
```

The values come from the first of these that has one:

1. the displayed content: the title, the summary and the image of an article, the title of a content model item;
2. the [settings of the page](../admin-panel/content-management/pages#search-engines);
3. the menu item and the site information entered in the admin panel (name, description, icon).

The Inertia props hold them: `meta` for the content, `defaultMeta` for the page and the site.

::: warning
The content itself is displayed by JavaScript. Google reads it, with a delay; other search engines and most AI crawlers only read the tags above.
:::
