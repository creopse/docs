---
layout: doc
---

# Backups

A backup gathers the database, the plugins and the media of the site in one file. It lets you go back after a mistake, an update or a breakdown.

This section needs the **Manage backups** permission, which only the super admin has at first: a backup holds all the data of the site.

## Make a backup

**Back up now** starts one. Untick **Include the media** to keep only the database, which is lighter. The backup goes on even if you leave the page.

## Automatic backup

Choose the frequency (every night, week or month) and how many backups to keep. The oldest ones are deleted; those you start yourself never are.

The row of small boxes shows the days that have a backup. An empty box in the middle is a missed night.

If a message says that the automatic backup cannot start, pass it on to the person who manages the server.

## Download

By default, the backups are on the same server as the site. Download one from time to time and keep it elsewhere, in a safe place.

## Restore

**Restore** gives the command to run on the server. Everything added or changed since the backup is lost, and everyone has to sign in again. See [the details for developers](../../developers/deployment/production#backups).
