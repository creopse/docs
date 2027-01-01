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

## Une adresse par langue

Par défaut, un site bilingue a une seule adresse par page, et la langue est choisie dans le navigateur : les moteurs de recherche n'en voient qu'une. **Paramètres > Général > Langues du site** donne une adresse à chaque langue :

| Langue | Accueil | Page |
| --- | --- | --- |
| Par défaut (ici le français) | `/` | `/a-propos` |
| Autre | `/en` | `/en/a-propos` |

- Les adresses de la langue par défaut ne changent pas. `/fr/a-propos` mène à `/a-propos` avec une redirection permanente.
- L'adresse fixe la langue du site, quels que soient le navigateur et un choix précédent. Personne n'est redirigé selon sa langue.
- Chaque page annonce l'autre langue avec `hreflang`, dans son en-tête et dans le plan du site.
- Les menus, les permaliens et les liens Inertia restent dans la langue affichée. Les routes ne changent pas : Creopse retire la langue de l'adresse avant de les chercher, et une route du site qui commence par `/en` garde la priorité.
- Une redirection écrite sans langue vaut pour toutes.

Dans un template, `updateLang('en')` ouvre la page affichée à son adresse en anglais. Pour un lien `<a>` écrit à la main, passez son chemin à `localizePath` :

```vue
<a :href="localizePath('/contact')">{{ $t('Contact') }}</a>
```

::: warning
Activez ce réglage quand le site utilise une version de `@creopse/vue` ou `@creopse/react` qui fournit `localizePath`. Avec une version plus ancienne, le sélecteur de langue du site n'a plus d'effet.
:::

## Balises des pages

La vue `creopse::head` écrit la description, l'adresse canonique, les balises Open Graph et Twitter, et les données structurées (`Article` pour un article, `WebSite` pour l'accueil). `resources/views/app.blade.php` l'inclut :

```blade
@include('creopse::head')
```

Les valeurs viennent du contenu affiché, et sinon des informations du site saisies dans l'administration (nom, description, icône).

::: warning
Le contenu lui-même est affiché par JavaScript. Google le lit, avec un délai ; d'autres moteurs et la plupart des robots d'IA ne lisent que les balises ci-dessus.
:::
