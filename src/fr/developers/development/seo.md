---
layout: doc
---

# Référencement

Depuis la 0.3, Creopse donne aux moteurs de recherche et aux réseaux sociaux ce qu'ils lisent en premier. Il n'y a rien à configurer.

## Plan du site

`/sitemap.xml` liste :

- les pages vers lesquelles mènent les menus, si l'élément de menu est actif ;
- les articles publiés, les catégories actives, les tags utilisés et les items actifs des modèles de contenu, quand un [permalien](./permalinks) avec une page mène à eux.

`/robots.txt` donne l'adresse de ce plan. Vous pouvez aussi la déclarer dans la Google Search Console.

Pour écrire vos propres règles, créez `public/robots.txt` ou `public/sitemap.xml` : votre fichier remplace celui de Creopse.

## Balises des pages

La vue `creopse::head` écrit la description, l'adresse canonique, les balises Open Graph et Twitter, et les données structurées (`Article` pour un article, `WebSite` pour l'accueil). `resources/views/app.blade.php` l'inclut :

```blade
@include('creopse::head')
```

Les valeurs viennent du contenu affiché, et sinon des informations du site saisies dans l'administration (nom, description, icône).

::: warning
Le contenu lui-même est affiché par JavaScript. Google le lit, avec un délai ; d'autres moteurs et la plupart des robots d'IA ne lisent que les balises ci-dessus.
:::
