---
layout: doc
---

# Redirects

When the address of a page changes, its links elsewhere on the web and in the search engines lead to nothing. A redirect sends them to the new address. This screen also lists the addresses that visitors ask for in vain.

![Redirects](/images/screenshots/en/light/redirects.png#light-only)
![Redirects](/images/screenshots/en/dark/redirects.png#dark-only)

## Adding a redirect

| Field | Role |
| --- | --- |
| **Old address** | An address of the site, such as `/old-page`. A full address can be pasted: only its path is kept. Capital letters and a final `/` make no difference. |
| **New address** | A page of the site (`/new-page`), or a full address (`https://...`) on another site. |
| **Type** | **Permanent (301)** tells the search engines to replace the old address. **Temporary (302)** keeps it. |

**A page that exists always comes first.** A redirect only acts when the old address leads to nothing. If a page comes back at this address, the list says that the redirect has no effect.

### Moving a whole section

`/*` at the end of the old address stands for everything that follows:

| Old address | New address | Result |
| --- | --- | --- |
| `/blog/*` | `/news/*` | `/blog/my-article` leads to `/news/my-article` |
| `/blog/*` | `/news` | `/blog/my-article` leads to `/news` |

The most precise redirect wins: one for `/blog/my-article` comes before the one for `/blog/*`. `/blog` itself needs its own redirect.

### Parameters

The parameters of the visitor, such as `?utm_source=...`, follow them to the new address. An old address can hold its own, for a site whose pages were all in one file: `/page.php?id=3`.

## Missing pages

![Missing pages](/images/screenshots/en/light/missing-pages.png#light-only)
![Missing pages](/images/screenshots/en/dark/missing-pages.png#dark-only)

This tab lists the addresses that lead to nothing, the most asked for first, with the last page that led there. For each one:

- **Redirect** opens the form with the address already filled in.
- **Ignore** puts it aside, for an address that is not worth a redirect.

What the robots try at random (`/wp-login.php`, `/.env`...) is left out, and the parameters of the addresses are not kept. An address that nobody has asked for in 90 days is forgotten.

::: tip For developers
The 90-day cleanup needs the [scheduler](../../deployment/production) of the server. Both lists need the `manage-content` permission.
:::
