---
layout: doc
---

# Media Library

The media library centralizes all of your site's images, videos, audio files, and documents. A file uploaded here can be reused on any page without uploading it again.

![Media Library](/images/screenshots/en/light/media-library.png#light-only)
![Media Library](/images/screenshots/en/dark/media-library.png#dark-only)

## Finding a file

- The **All / Image / Video / Audio / Document / Other** tabs filter the library by file type.
- The **Months** filter and the **Search** field narrow down the list further.
- The **Trash** tab groups deleted files, which can still be recovered.

## Adding a file

The **Add** button at the top right opens the upload dialog for a new file.

## Describe an image

The information of an image has an **Alternative text** field, one per language. It says what the image shows to the people who do not see it, and to the search engines. Write a short sentence, as you would describe it on the phone, without starting with "Image of".

![Alternative text](/images/screenshots/en/light/image-alt.png#light-only)
![Alternative text](/images/screenshots/en/dark/image-alt.png#dark-only)

It is written once: the site uses it wherever the image is shown, in the texts of the articles too. Leave it empty for an image that is purely decorative.

To find the images left to describe, open the **Images** tab of the media library and tick **Without alternative text**.

## Actions on a file

Each thumbnail offers these actions: view the file's information, copy its address, edit it when it is an image, and delete it.

::: tip
A checkbox on each file (and **Select all** at the top of the list) lets you apply an action to several files at once.
:::

## Where a file is used

The information of a file lists the contents that show it: pages, sections, articles, content items, menus, settings. Each one opens with a click. A content whose draft alone shows the file is marked **Draft**, and the contents you do not have access to are only counted.

![Where a file is used](/images/screenshots/en/light/media-usages.png#light-only)
![Where a file is used](/images/screenshots/en/dark/media-usages.png#dark-only)

- **Delete** tells how many contents use the file. They keep showing it: the file leaves the library, but stays on the server.
- **Edit** crops or rotates an image. When saving, **Yes** replaces the file, and the contents that use it show the new one; **No** keeps the file and adds the edited image to the library.

The data that plugins keep on their own side is not searched.

::: tip Are you a developer?
A technical version of this section exists in the [Developer Docs](../../developers/admin-panel/media-management).
:::
