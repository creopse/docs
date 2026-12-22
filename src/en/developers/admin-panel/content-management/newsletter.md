---
layout: doc
---

# Newsletter

This section manages the site's newsletter subscribers (by email and by phone) as well as the campaigns sent out, across three tabs.

## Newsletter Emails

![Newsletter Emails](/images/screenshots/en/light/newsletter-emails.png#light-only)
![Newsletter Emails](/images/screenshots/en/dark/newsletter-emails.png#dark-only)

List of subscribed email addresses (**Email**, **Creation** columns). **Add an email address** registers one manually; **Export**/**Import** manage the list in bulk through a file.

## Newsletter Numbers

![Newsletter Numbers](/images/screenshots/en/light/newsletter-numbers.png#light-only)
![Newsletter Numbers](/images/screenshots/en/dark/newsletter-numbers.png#dark-only)

Same principle as emails, for phone number subscribers.

## Newsletter Campaigns

![Newsletter Campaigns](/images/screenshots/en/light/newsletter-campaigns.png#light-only)
![Newsletter Campaigns](/images/screenshots/en/dark/newsletter-campaigns.png#dark-only)

List of sent campaigns (**Title**, **Subject** columns). **Add a campaign** creates a new one.

Under the title is the state of the last send: never sent, sending, sent, stopped, or sent with failures.

### Sending a campaign

1. **Send me a test** sends the campaign to your own address, to see it in a real mailbox.
2. **Launch campaign** sends it to those of its recipients who are still subscribed. Sending goes on even if you leave the page. Meanwhile the campaign cannot be edited, and the same button lets you **stop sending**.
3. **History** shows each send. When messages failed, or had not left when it was stopped, a button sends them to the remaining recipients only.

An email address receives the campaign with its layout; a phone number receives the raw content by SMS.

::: tip The scheduler
Long lists are sent by the [Laravel scheduler](https://laravel.com/docs/scheduling#running-the-scheduler), which must run on the server. Without it, sending only moves on while the campaigns page is open.
:::

SMS are sent from the first phone number of the site, or from `TWILIO_FROM` when it is set. `TWILIO_SID` and `TWILIO_TOKEN` are required.

### Unsubscribing

Each email ends with an unsubscribe link, and mail services show their own button. `APP_URL` must therefore be the real address of the site. People who unsubscribe stay in the list as **Unsubscribed** and receive nothing more; an import does not subscribe them again. They can come back through the form of the site.
