---
layout: doc
---

# Updating Creopse

The `creopse/creopse` package is versioned through Git tags (currently the `v0.x` series — the API may still evolve) and updates like any other Composer dependency, with one particularity: the files published into the host application at install time don't update themselves.

## 1. Update the package

```bash
composer update creopse/creopse
```

This command stays within the same series: a site that requires `^0.5` does not receive 0.6. To move to another series, read the [changelog](https://github.com/creopse/laravel-package/blob/master/CHANGELOG.md) first, then require the new version:

```bash
composer require "creopse/creopse:^0.6" -W
```

## 2. Update the site

```bash
php artisan creopse:update
```

Available since 0.3, this command:

- replaces the admin interface, keeping `config.jsonc`, `.htaccess` and the plugins of `public/creopse`;
- runs the migrations and adds the missing permissions;
- creates the [WebP copies](./utilities#images) of the images already there, if they are missing;
- clears Laravel's caches;
- deletes `public/robots.txt` if it holds no rule, to make room for [the one of Creopse](./seo).

It touches no other file of the site (`resources/`, `routes/`, `config/`, `.env`...).

In production, it asks for a confirmation before the migrations. In a deployment script, add `--no-interaction`: the migrations then run without a question. The `--no-migrate` option leaves the database as it is, and `--no-images` does not create the copies of the images: the first time, they can take a while on a site with many of them.

::: tip
If your deployment caches the configuration or the views (`config:cache`, `view:cache`), run these commands after `creopse:update`.
:::

## 3. Take over the starter files

The files copied into the site at install time are yours. When one of them has to change, the changelog says so.

To start again from all the files of the new version, rerun the installer:

```bash
php artisan creopse:install -t vue   # or -t react, depending on the project's frontend
```

::: warning
This command deletes and replaces `resources/`, `routes/`, `database/migrations`, `database/seeders`, and replaces `config/`, `app/Models` and `package.json` among others. Commit or back up your changes first. The `--no-force` option keeps every existing file and only adds the missing ones.
:::

On a site where Creopse is already installed, `.env` (including its `APP_KEY`), `.env.production`, `.npmrc`, `composer.json` and `README.md` are never replaced.

See also [Production Deployment](../deployment/production) for the checklist to revalidate after an update.
