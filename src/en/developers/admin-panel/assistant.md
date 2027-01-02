---
layout: doc
---

# AI assistant

The assistant suggests texts in the panel with the AI of your choice: Claude (Anthropic) or GPT (OpenAI). It is off until you give it a key, and nothing that it writes is saved before someone has read it.

![AI assistant](/images/screenshots/en/light/assistant.png#light-only)
![AI assistant](/images/screenshots/en/dark/assistant.png#dark-only)

## What it does

| Where | What |
| --- | --- |
| Media library | The [alternative text](./media-management) of an image, or of all those that have none |
| Page, **Search engines** | The [title and the description](./content-management/pages) of the page |
| Text fields and editor | Correct, rephrase, shorten, simplify or change the tone |
| New article | A draft from a subject and notes |
| Multilingual fields | The translation, in place of Google or DeepL |

The [user guide](../../users/sections/assistant) explains each one.

## Turn it on

1. Create a key on [platform.claude.com](https://platform.claude.com) or [platform.openai.com](https://platform.openai.com). The API is paid by use: a ChatGPT subscription is not enough. A restricted OpenAI key has to be able to read the models and to create responses.
2. In **Settings › AI assistant**, choose the provider, paste the key and choose the model.
3. Set the most to spend each month, then save. The key is tried first, which costs nothing.

The server has to reach `api.anthropic.com` or `api.openai.com`.

## Models and prices

| Model | Sent | Written |
| --- | --- | --- |
| Claude Opus 5.6 (default) | $4 | $20 |
| Claude Sonnet 5.6 | $2 | $10 |
| Claude Haiku 5.5 | $0.10 | $0.50 |
| GPT-6.2 Sol | $2 | $10 |
| GPT-6.3 Astra | $8 | $40 |
| GPT-6 Luna | $0.10 | $0.50 |

Prices of the providers for a million tokens, in January 2027. The panel counts with them: the bill of the provider is the one that counts.

## Limit the spending

The limit is $10 a month at first, and $1,000 at most. Once it is reached, the assistant stops until the first day of the next month. The request that reaches it still ends, so the month can go slightly over.

The limit belongs to the site. Set one in the account of the provider too, above all if the key is used elsewhere.

Before a batch of images, the panel shows an estimate of its price and what is left for the month. It handles 60 images a minute at most.

## Permissions

| Permission | Gives |
| --- | --- |
| `manage-app-settings` | The key, the model and the limit |
| `use-assistant` | The suggestions, paid by the site |

`use-assistant` is given to the super admins and the admins. It comes on top of the permission of what the text is for: `upload-media` for an image, `manage-content` for a page, `create-article` for a draft.

A translation made by the assistant does not ask for `use-assistant`: those who can translate in the panel use the service chosen in the settings.

## What is sent

Only what the request needs: a reduced copy of the image, the texts of the page, the text to rework or to translate, or the subject and the notes of an article. The messages of the forms and the accounts are never sent.

OpenAI keeps the requests for up to 30 days, and so does Anthropic with Claude Opus 5.6.

The site keeps the date, the account, the model and the cost of each request, not the texts.

## The key

It is encrypted in the database with the `APP_KEY` of the site, never shown again, and left out of the exported settings. On a site restored with another `APP_KEY`, type it again.

## When it does not answer

| Message | What to do |
| --- | --- |
| The provider refuses the key | Create another key, and paste it in the settings |
| The key does not give access to this model | Choose another model, or open it in the account of the provider |
| No credit left | Add credit in the account of the provider |
| The most to spend this month is reached | Raise the limit, or wait for the next month |
| The assistant cannot read this image | It is an SVG, or too large: write the text yourself |
| The server could not reach the provider | Check that the server can call the address above |

An answer that cannot be used is written in the log of Laravel.
