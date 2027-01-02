---
layout: doc
---

# Settings

Configure your site's general options, organized into tabs: **General**, **Appearance**, **Content**, **Translation**, **AI assistant**, **Security**, **Emails** and **Webhooks**. A plugin that has settings adds its own tab.

![Settings](/images/screenshots/en/light/settings.png#light-only)
![Settings](/images/screenshots/en/dark/settings.png#dark-only)

## General

Who can register, and the address of the panel. When you change this address, the panel opens again at the new one. An address that the site already uses, such as the one of a page, is refused.

Under **Comments and newsletter**, two choices, on for a new site:

- **Approve the comments before they are published**: the site shows a comment only once you publish it, see [News management](./news-management#comments).
- **Confirm the newsletter addresses**: whoever subscribes receives an email with a link, and is subscribed only after using it. It needs a mail server: without one, the addresses are added at once.

Under **Languages of the site**, **One address per language** helps the search engines find the site in each language. The default language keeps its addresses, the other one adds its code: `/contact` and `/fr/contact`. It is off at first: ask your developer whether your site is ready before you turn it on, and do not change the default language afterwards, as the addresses that the search engines know would change.

## Appearance

Graphic elements of the administration (logo, icon, and their monochrome versions) and customization of the authentication pages (background image and color, for both light and dark mode).

## Translation

A button translates the multilingual fields with the service of your choice: Google Translate or DeepL, with an API key of theirs, or the AI assistant.

## AI assistant

The [AI assistant](./assistant) suggests texts: drafts, corrections, alternative texts of the images. It needs a key of Anthropic (Claude) or OpenAI, paid by use. Set the most to spend each month: once it is reached, the assistant stops until the next one.

## Emails

Until the mail server is set, no email leaves: neither the password links nor the sign-in codes. The dashboard reminds you of it.

Fill in the SMTP details given by your host or your sending service, then the address that will receive the test email. **Test and save** sends this email first, then asks for your password. If the test fails, nothing is saved and the reason is shown.

## Webhooks

A webhook tells another tool, such as your CRM, a spreadsheet, Zapier or Make, as soon as a form message arrives or a content changes. Paste the address that this tool gives you, choose what it follows, then press **Test** to check that a message arrives.

**History** shows what was sent and the answer. A message that does not arrive is sent again by itself several times.

## Global actions

- **Export** downloads a copy of your current settings, without the translation API keys.
- **Import** fills in the settings from a previously exported file. Check them, then save.
- **Restore** reverts to the default values: the logos, the colors, the translation API keys and the address of the panel are erased.
- **Save** applies the current changes.

::: tip
Export your settings before making a significant change — this lets you roll back easily if something goes wrong.
:::

::: tip Are you a developer?
A technical version of this section exists in the [Developer Docs](../../developers/admin-panel/customization).
:::
