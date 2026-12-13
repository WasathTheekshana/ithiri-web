# Privacy Policy

Effective 13 December 2026

Ithiri is made by one person, Wasath Theekshana, in Sri Lanka. This policy explains, in plain words, what happens to your information when you use Ithiri on iPhone, Apple Watch and in its widgets.

## The short version

- Your money records stay on your iPhone. There is no Ithiri server that holds them.
- No ads, no trackers, no analytics, no crash reporting of its own and no third-party code inside the app.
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

**Sharing (optional).** To split bills or save toward a goal with other people, you sign in with Google or Apple. You can skip this during setup and do it later, or never. Sign-in runs through Google's Firebase Authentication, which receives what you approve on the sign-in screen:

- With Google: your name, email address and profile picture.
- With Apple: your name and an email address. Apple lets you hide your real address and use a private relay address instead. Apple doesn't share a picture.

Shared groups and goals are stored in Google Cloud Firestore. Before anything is uploaded, it is sealed on your iPhone with a key only the group's members hold, so the server can't read amounts, names or notes. The server can see which accounts belong to a group, whether it's a group or a goal, and when it changed. The people in a group or goal see your name and, if you signed in with Google, your profile picture.

**Emails from Ithiri.** Ithiri's emails are sent from ithiri.wasath.site through Resend, an email delivery service. Ithiri sends two kinds, and nothing for marketing:

- A welcome email, once, the first time you sign in. It goes to the email address your sign-in shared.
- An invitation, when someone in a shared group or goal types your email address to invite you. To send it, Ithiri's server receives your address, the inviter's name, whether it's a group or a goal, its name, and the link to join. These are kept in Firestore for up to 14 days, so the invitation can also show up in Ithiri if you sign in with that address, and are deleted sooner when you join or tap Not now. The link only lets you ask to join: someone in the group still has to let you in. Inviting by email is optional; you can share a link yourself and nothing goes through Ithiri's server.

Every email has a link to stop Ithiri emails to that address. Ithiri then keeps a one-way fingerprint (a hash) of the address so it knows not to email it again. To limit misuse, the server also counts how many invitations each account sends a day.

**Email.** If you write to support, I receive your email address and whatever you choose to send. The message Ithiri starts for you includes the app's version and build and your iOS version, so I know which build you're on. You can delete them before sending.

## Crash reports and beta testing

Ithiri has no crash reporting or analytics of its own. Apple can share some diagnostics with me, under Apple's own privacy policy:

- **TestFlight.** If you test a beta, Apple shares with me the feedback and screenshots you choose to send, crash reports, and basic details such as your device model, iOS version, and when you installed and opened the beta. Your name and email are visible to me if I invited you by email.
- **App Store.** If you turned on Share with App Developers in your iPhone's Analytics & Improvements settings, Apple may share crash reports and usage statistics with me. They don't identify you.

These never include your money records.

## Apple Watch and widgets

The watch app and widgets show your figures by passing them between your own devices, directly or through storage on the iPhone that only Ithiri can open. They don't go through any server.

## What I never do

- Sell, rent or trade your information.
- Show ads or let anyone track you across apps and websites.
- Collect analytics, usage statistics or crash logs myself. Apple's diagnostics are described above.
- Look at your records. I can't: they're on your iPhone, and shared ones are sealed.

## Your choices

- Export everything as a spreadsheet from Settings, Import & export.
- Delete your sharing account from Settings, Account. This removes your account and your keys, takes you out of shared groups, and deletes email invitations you sent or received. If you signed in with Apple, Ithiri also asks Apple to remove its sign-in for your Apple Account.
- Erase everything from Settings. This deletes all of Ithiri's data on your iPhone and what it shows on your Apple Watch and widgets, and its Keychain items, including shared-group keys kept in iCloud Keychain. If you're signed in, it deletes your sharing account first, as above. Ithiri then opens like the first time.
- Delete Ithiri from your iPhone to erase all its data from the device.
- Backups you made earlier follow your backup settings, and keep a copy until they're replaced.

## Children

Ithiri is meant for people aged 13 and older. Signing in uses a Google or Apple account, which have their own age rules.

## Changes

If this policy changes, the new version will appear in the app and on ithiri.wasath.site with a new date. A change that affects your data in a meaningful way will be mentioned in the update notes.

## Contact

Questions or requests: wasath.vt@gmail.com
