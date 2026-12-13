# Privacy Policy

Effective 13 December 2026

Ithiri is made by one person, Wasath Theekshana, in Sri Lanka. This policy explains, in plain words, what happens to your information when you use Ithiri on iPhone, Apple Watch and in its widgets.

## The short version

- Your money records stay on your iPhone. There is no Ithiri server that holds them.
- No ads, no trackers, no analytics, no crash reporting and no third-party code inside the app.
- You don't need an account. Signing in is only for sharing with other people, and it's optional.
- Nothing about you is sold or shared for marketing. Ever.

## What stays on your iPhone

Everything you add to Ithiri: income, expenses, transfers, categories, budgets, cards and accounts (a name, the bank and the last four digits, never a full card number), savings goals, loans, subscriptions, split bills and your settings.

It's kept in Ithiri's own storage on the device, which iOS encrypts while your iPhone is locked. App Lock can also ask for Face ID, Touch ID or your passcode each time Ithiri opens, and balances are hidden in the app switcher and while the screen is recorded or shared.

If you back up your iPhone to iCloud or a computer, iOS includes Ithiri's data in that backup, under your own Apple account.

## Bank SMS

Apple doesn't let apps read your messages. If you choose to set it up, an automation in Apple's Shortcuts app passes bank alerts to Ithiri. Ithiri reads each alert on your iPhone and keeps only what it needs: the amount, currency, date, merchant and card. The text of the message is not saved; a one-way fingerprint is kept so the same alert isn't added twice.

On iPhones with Apple Intelligence, alerts in an unfamiliar format may be read by Apple's on-device model. That happens on your iPhone and the message isn't sent anywhere.

## What goes online, and why

**Exchange rates.** To convert amounts in other currencies, Ithiri downloads public exchange rate tables from open.er-api.com and from the free currency-api files served by jsDelivr and Cloudflare Pages. The request names only the currency, such as USD. Like any web request, these services can see your device's IP address. Nothing about you or your spending is sent.

**Sharing (optional).** To split bills or save toward a goal with other people, you sign in with Google or Apple. Sign-in runs through Google's Firebase Authentication, which receives your name, email address and profile picture, as you approve on the sign-in screen. Shared groups and goals are stored in Google Cloud Firestore. Before anything is uploaded, it is sealed on your iPhone with a key only the group's members hold, so the server can't read amounts, names or notes. The server can see which accounts belong to a group, whether it's a group or a goal, and when it changed.

**Email.** If you write to support, I receive your email address and whatever you choose to send.

## Apple Watch and widgets

The watch app and widgets show your figures by passing them between your own devices, directly or through storage on the iPhone that only Ithiri can open. They don't go through any server.

## What I never do

- Sell, rent or trade your information.
- Show ads or let anyone track you across apps and websites.
- Collect analytics, usage statistics or crash logs.
- Look at your records. I can't: they're on your iPhone, and shared ones are sealed.

## Your choices

- Export everything as a spreadsheet from Settings, Import & export.
- Delete your sharing account from Settings, Account. This removes your account and your keys, and takes you out of shared groups.
- Delete Ithiri from your iPhone to erase all its data from the device. Backups you made earlier follow your backup settings.

## Children

Ithiri is meant for people aged 13 and older. Signing in uses a Google or Apple account, which have their own age rules.

## Changes

If this policy changes, the new version will appear in the app and on ithiri.wasath.site with a new date. A change that affects your data in a meaningful way will be mentioned in the update notes.

## Contact

Questions or requests: wasath.vt@gmail.com
