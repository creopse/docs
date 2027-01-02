---
layout: doc
---

# Forms

The **Forms** screen makes the forms of the site, such as a contact form or a quote request, and receives what the visitors send.

![Form editor](/images/screenshots/en/light/form-editor.png#light-only)
![Form editor](/images/screenshots/en/dark/form-editor.png#dark-only)

## Making a form

**Add a form** opens a form that already has a name, an email and a message. The **Form name** is what the code of the site uses. It is made from the title, and you can choose another one. When you change it, the pages that show the form follow, and the former names still lead to it: no other form can take them. Use the new name in the code all the same.

Each field has:

| Setting | Role |
| --- | --- |
| **Name of the field** | What the visitor reads, in each language. |
| **Possible answers** | For a drop-down list, a single choice or several choices. |
| **Example** and **Help** | Shown in the empty field, and under it. |
| **Required** | The form cannot be sent without it. |
| **Half the width** | Two such fields share a line, except on a phone. |

The eye **hides** a field without removing it: visitors are no longer asked for it, even when it is required, and the messages already received keep it.

The types are: short text, email, phone, long text, number, date, drop-down list, one choice, several choices, consent and file.

The **After sending** tab sets the message shown to the visitor, the addresses that receive each message by e-mail, the automatic answer to the visitor, and how long the messages are kept.

## Placing a form on a page

Add the **Form** section to a page, then choose the form. The site needs no code for it.

To place it elsewhere, use the component with the **Form name**, which the list of forms shows and copies:

::: code-group

```vue [Vue]
<SiteForm name="contact" />
```

```tsx [React]
<SiteForm name="contact" />
```

:::

The form follows the font and the colors of the page. To change its look, aim at its classes, for example `.creopse-form .creopse-form__input`. To draw everything yourself, `useSiteForm(name)` gives the fields, the values, the errors and `submit()`.

To keep the **Form** section but with your own design, create a `SiteForm` section component in the site: it replaces the one of Creopse.

A section of your own can also hold a form: use the `form` field type in its data structure. Its value is the name of the form.

## Reading the messages

![Messages of the forms](/images/screenshots/en/light/form-messages.png#light-only)
![Messages of the forms](/images/screenshots/en/dark/form-messages.png#dark-only)

Each message has a status: **new**, **read**, **done** or **spam**. Opening one marks it as read. You can add a note for your team, download the joined files, answer by e-mail, and search all the messages.

**Export** saves the messages of a form as a table that Excel and other spreadsheets open.

## Notifications

- The accounts that can handle the messages are told in the panel.
- The addresses set in the form receive each message in full. Answering this e-mail answers the visitor.
- Without an address in the form, the accounts that handle the messages receive it, if they accept e-mails.
- The automatic answer needs an **Email** field. An address gets one answer per hour for each form.

## Protection

The server checks each message against the form. Each visitor can send a limited number of messages, the same limit as for the [forms based on a content model](../development/content-models). A hidden field catches the robots. There is no captcha.

The joined files are kept out of the public folder and can only be downloaded from the panel. Documents and images are accepted, up to 10 MB each.

```php
// config/creopse.php
'forms' => [
    // ...
    'disk' => env('CREOPSE_FORMS_DISK', 'local'), // never a public disk
    'file_types' => null, // for example ['pdf', 'jpg', 'png']
    'max_file_size_kb' => env('CREOPSE_FORMS_MAX_FILE_SIZE_KB', 10240),
],
```

The limits of PHP (`upload_max_filesize` and `post_max_size`) also apply.

::: warning Backups
The backups of the panel do not hold the files joined to the messages. Save the `storage/app` folder of the server too if you need them.
:::

## Permissions

| Permission | Gives |
| --- | --- |
| `manage-content` | Making and changing the forms |
| `manage-form-messages` | Reading, exporting and deleting the messages |

Deleting a form that has messages needs both. The automatic deletion of old messages needs the [scheduler](../deployment/production) of the server.
