---
layout: doc
---

# Pages

This section (labeled **Page Sections** in the side menu) manages the site's pages and the assembly of their sections. It corresponds to the [`creopse page`](../../resources/cli#creopse-page-alias-pag) CLI group.

![Pages](/images/screenshots/en/light/page-management.png#light-only)
![Pages](/images/screenshots/en/dark/page-management.png#dark-only)

## Page list

A **Filter pages** field lets you search for a page by name. At the bottom of the list:

- **Add page** — creates a new page (title per language, display position).
- **Rearrange pages** — changes the order of pages in the list (does not affect their URL).

## Page detail

Once a page is selected from the list:

- **Edit page** — edits the title (per language), content and position of the page.
- **Delete** — removes the page.
- **Search engines** — sets the title, the description and the sharing image of the page (see [below](#search-engines)).
- **Open the visual editor** — switches to the [visual editor](./visual-editor) for this page.

### Attached sections

Each section attached to the page appears in an ordered list, with:

- a reorder handle (drag and drop);
- a **Display** checkbox — enables/disables the instance without detaching it (equivalent to `creopse page toggle-section-status`);
- the section's name;
- a **Data & Settings** button — edits the data and settings of this specific section instance;
- a counter ("X Section(s)") at the bottom of the list.

The **Insert or remove sections** block lets you attach a new section instance to the page, or detach an existing one.

## Search engines

The **Search engines** button opens what Google and the social networks show of the page, with a preview that follows what you type.

![Search engines](/images/screenshots/en/light/page-seo.png#light-only)
![Search engines](/images/screenshots/en/dark/page-seo.png#dark-only)

| Field | When it is empty |
| --- | --- |
| **Title** (per language) | The title of the menu item, then the name of the site. |
| **Description** (per language) | The description of the site. |
| **Sharing image** | The icon of the site. |

- The title is used as it is: add the name of the site yourself if you want it there. Beyond about 60 characters for the title and 155 for the description, the search engines usually cut the text.
- On a page that shows articles or items of a content model, each content keeps its own title. The description and the image serve the contents that have none.
- A menu item that leads to one section of the page keeps its own title.
- Saving applies at once, without a draft, and adds a version to the history of the page.
- The button is off while the order or the visibility of the sections is not saved.

### Hide a page

**Hide this page from search engines** asks Google and the others not to show it: a thank-you page, a private offer, a page being prepared. Anyone who has its address can still open it: this is not a protection.

- A page that shows articles or items of a content model hides them all.
- A hidden page has **Hidden from search engines** next to its name.

The search engines and the social networks keep what they read: a change can take days to show.

## History

The **History** button is in the form of an article and of a content model item, and at the top of each page and of each of its sections. It lists the last versions, with their author, their date and what they changed.

- **Differences** shows, field by field, what putting this version back would bring back and take away.
- **Restore** puts it back. The current version stays in the history, so this can be undone.

The history of a page holds its title, its settings for the search engines, its sections, their order and which are hidden. A section that was removed comes back with its content; those added since stay. The content of each section has its own history.

The status, the address and the author of a content stay as they are. The last 30 versions are kept — see [Configuration](../../development/configuration#content-versions).

### Two people on the same content

When someone else saved the content after you opened it, a message says who and when before anything is overwritten. **Overwrite** keeps your version, and theirs stays in the history. **Cancel** leaves your changes in the form.

## Drafts

**Save draft** keeps your changes without changing the site, which shows the published version until you choose **Publish**. The button is there for a published article, an active content model item, a section, and the order or the visibility of a page's sections.

- A content has a single draft, kept on the server: you find it again from another device, and anyone who can edit the content sees it and can carry on with it.
- When the content is opened, the form shows the draft, with its author and date. **Delete draft** goes back to the published version.
- The lists show which contents have **unpublished changes**. A dot marks the pages concerned in the menu.
- If someone else saved a draft since you opened the content, a message tells you before replacing it. A draft that is replaced or deleted is lost: it is not part of the history.
- A version of the history cannot be restored while there is a draft.

Adding and removing sections still applies at once.

::: tip For developers
Creating pages and attaching sections (with `link-id`, ordering, enabling/disabling) can also be scripted through the CLI — see [Pages](../../development/pages) and how sections work in detail in [Sections & Widgets](../../development/sections-widgets).
:::

::: tip See also
An end-user–oriented version of this section exists in the [User Guide](../../../users/sections/content-management).
:::
