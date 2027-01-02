---
layout: doc
---

# Référencement

Depuis la 0.3, Creopse donne aux moteurs de recherche et aux réseaux sociaux ce qu'ils lisent en premier. Rien n'est à configurer, et le titre, la description et l'image de partage de chaque page sont réglables.

## Plan du site

`/sitemap.xml` liste :

- les pages vers lesquelles mènent les menus, si l'élément de menu est actif ;
- les articles publiés, les catégories actives, les tags utilisés et les items actifs des modèles de contenu, quand un [permalien](./permalinks) avec une page mène à eux.

`/robots.txt` donne l'adresse de ce plan. Vous pouvez aussi la déclarer dans la Google Search Console.

Pour écrire vos propres règles, créez `public/robots.txt` ou `public/sitemap.xml` : votre fichier remplace celui de Creopse.

## Pages cachées

Une page [cachée des moteurs de recherche](../admin-panel/content-management/pages#cacher-une-page) est absente du plan du site, et toutes ses adresses répondent avec l'en-tête `X-Robots-Tag: noindex`. Le template n'a rien à faire. Ne l'interdisez pas en plus dans `robots.txt` : les moteurs ne liraient plus cet en-tête. Si un cache ou un proxy sert vos pages, il doit le transmettre.

## Balises des pages

La vue `creopse::head` écrit la description, l'adresse canonique, les balises Open Graph et Twitter, et les données structurées (`Article` pour un article, `WebSite` pour l'accueil). `resources/views/app.blade.php` l'inclut :

```blade
@include('creopse::head')
```

Les valeurs viennent du premier de ces niveaux qui en a une :

1. le contenu affiché : titre, résumé et image d'un article, titre d'un élément de modèle de contenu ;
2. les [réglages de la page](../admin-panel/content-management/pages#referencement) ;
3. l'élément de menu et les informations du site saisies dans l'administration (nom, description, icône).

Les props Inertia les contiennent : `meta` pour le contenu, `defaultMeta` pour la page et le site.

::: warning
Le contenu lui-même est affiché par JavaScript. Google le lit, avec un délai ; d'autres moteurs et la plupart des robots d'IA ne lisent que les balises ci-dessus.
:::
