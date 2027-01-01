---
layout: doc
---

# Media Management

The media library centralizes the site's images, videos, audio files, and documents. A file uploaded here can be reused on any page or in any content model without uploading it again.

![Media Library](/images/screenshots/en/light/media-library.png#light-only)
![Media Library](/images/screenshots/en/dark/media-library.png#dark-only)

## Organization

- The **All / Image / Video / Audio / Document / Other** tabs filter by file type.
- The **Months** filter and the **Search** field narrow down the list further.
- The **Trash** tab groups deleted files (deletion is reversible).

## Actions

**Add** uploads a new file. Each file then offers these actions: view its information, copy its address, edit it when it is an image, and delete it. A checkbox on each file lets you apply an action to several selected files at once.

## Where a file is used

The information of a file lists the contents that show it: pages, sections, articles, content items, menus, settings. Each one opens with a click. A content whose draft alone shows the file is marked **Draft**, and the contents you do not have access to are only counted.

![Where a file is used](/images/screenshots/en/light/media-usages.png#light-only)
![Where a file is used](/images/screenshots/en/dark/media-usages.png#dark-only)

- **Delete** tells how many contents use the file. They keep showing it: the file leaves the library, but stays on the server.
- **Edit** crops or rotates an image. When saving, **Yes** replaces the file, and the contents that use it show the new one; **No** keeps the file and adds the edited image to the library.

The data that plugins keep on their own side is not searched.

::: tip For developers
These same operations can be scripted through [`creopse media`](../resources/cli#creopse-media-alias-med) — useful for bulk-populating the media library while integrating a template rather than uploading each file manually. A **file** on disk and its database **record** (`MediaFile`) can be deleted independently of each other.
:::

::: tip See also
An end-user–oriented version of this section exists in the [User Guide](../../users/sections/media-library).
:::
