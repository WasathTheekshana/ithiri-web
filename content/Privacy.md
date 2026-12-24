# Privacy Policy

Effective 24 December 2026

Ithiri is made by one person, Wasath Theekshana, in Sri Lanka. This policy explains, in plain words, what happens to your information when you use Ithiri on iPhone, Apple Watch and in its widgets.

## The short version

- Your money records stay on your iPhone, and in your own private iCloud only if you turn on iCloud sync. There is no Ithiri server that holds them.
- No ads, no trackers, no analytics, no crash reporting of its own and no third-party code inside the app.
- You don't need an account. Signing in is only for sharing with other people, and it's optional.
- Nothing about you is sold or shared for marketing. Ever.

## What stays on your iPhone

Everything you add to Ithiri: income, expenses, transfers, categories, budgets, cards and accounts (a name, the bank and the last four digits, never a full card number), savings goals, loans, subscriptions, split bills and your settings.

It's kept in Ithiri's own storage on the device, which iOS encrypts while your iPhone is locked. App Lock can also ask for Face ID, Touch ID or your passcode each time Ithiri opens, and balances are hidden in the app switcher and while the screen is recorded or shared.

If you back up your iPhone to iCloud or a computer, iOS includes Ithiri's data in that backup, under your own Apple account.

**iCloud sync.** It's off unless you turn it on in Settings. When it's on, Ithiri keeps a copy of your records in your private iCloud database, under your own Apple account, so they're on your other iPhones and come back on a new one. Apple stores and encrypts it, and with Advanced Data Protection on, only your devices hold the keys. I can't see it. Turning it off stops syncing and keeps what's on your iPhone. Erase everything deletes the iCloud copy too.

## Bank SMS

Apple doesn't let apps read your messages. If you choose to set it up, an automation in Apple's Shortcuts app passes bank alerts and texts from companies you pay bills to, like your electricity or phone company, to Ithiri. Ithiri reads each one on your iPhone and keeps only what it needs: the amount, currency, date, merchant and card. If your bank writes your available balance, the latest one is kept with the last digits of the account, to show on the card. If your bank leaves it out, you can type it yourself, and Ithiri adds or takes off later alerts. If you track cash in hand, the amount you count is kept too. These balances stay on your iPhone, and are part of your private iCloud copy only if you turn on iCloud sync. The text of the message is not saved; a one-way fingerprint is kept so the same message isn't added twice.

On iPhones with Apple Intelligence, alerts in an unfamiliar format may be read by Apple's on-device model. That happens on your iPhone and the message isn't sent anywhere.

## What goes online, and why

**Exchange rates.** To convert amounts in other currencies, Ithiri downloads public exchange rate tables from open.er-api.com and from the free currency-api files served by jsDelivr and Cloudflare Pages. The request names only the currency, such as USD. Like any web request, these services can see your device's IP address. Nothing about you or your spending is sent.

**App updates.** About once a day, when you open Ithiri, it asks Apple's App Store which version of Ithiri is the newest, so it can tell you about an update. The request names only the app. Like any web request, Apple can see your device's IP address. Nothing about you or your spending is sent.

**Sharing (optional).** To split bills or save toward a goal with other people, you sign in with Google or Apple. You can skip this during setup and do it later, or never. Sign-in runs through Google's Firebase Authentication, which receives what you approve on the sign-in screen:

- With Google: your name, email address and profile picture.
- With Apple: your name and an email address. Apple lets you hide your real address and use a private relay address instead. Apple doesn't share a picture.

Shared groups and goals are stored in Google Cloud Firestore. Before anything is uploaded, it is sealed on your iPhone with a key only the group's members hold, so the server can't read amounts, names or notes. The server can see which accounts belong to a group, whether it's a group or a goal, and when it changed. The people in a group or goal see your name and, if you signed in with Google, your profile picture.

You can invite someone by typing the email address they use in Ithiri. No email is sent. Firestore keeps their address, your name, whether it's a group or a goal, and the link to join, so the invite can show up in their Ithiri when they sign in with that address. The group's name and everything in it stay sealed. The invite is deleted when they join or tap Not now, and expires after 14 days. The link only lets them ask to join: someone in the group still has to let them in. The people in the group see who was invited, sealed like the rest of the group, and any of them can cancel an invite. Anyone in a group can also take out someone who joined; that person loses access, and their name stays on what they're part of so the numbers still add up. The person who shared a goal can delete it for everyone, which removes it and everything in it from Firestore.

**Email.** If you write to support, I receive your email address and whatever you choose to send. The message Ithiri starts for you includes the app's version and build and your iOS version, so I know which build you're on. You can delete them before sending.

## Crash reports and beta testing

Ithiri has no crash reporting or analytics of its own. Apple can share some diagnostics with me, under Apple's own privacy policy:

- **TestFlight.** If you test a beta, Apple shares with me the feedback and screenshots you choose to send, crash reports, and basic details such as your device model, iOS version, and when you installed and opened the beta. Your name and email are visible to me if I invited you by email.
- **App Store.** If you turned on Share with App Developers in your iPhone's Analytics & Improvements settings, Apple may share crash reports and usage statistics with me. They don't identify you.

These never include your money records.

## Apple Watch and widgets

The watch app and widgets show your figures by passing them between your own devices, directly or through storage on the iPhone that only Ithiri can open. They don't go through any server.

## Notifications

Ithiri's reminders, recaps and alerts are worked out on your iPhone from your own records and scheduled with iOS. Nothing is sent to a server to make them, and there are no marketing notifications.

They can show on the Lock Screen, so they name a bill, budget or goal but not an amount. You can turn amounts on in Settings, Notifications, which asks for Face ID, Touch ID or your passcode first. You can turn each kind off there, or all of them in iOS Settings.

## If your records can't be opened

If a version of Ithiri ever can't open your records, it makes a copy of them on your iPhone and leaves the originals alone. The copy is sent nowhere unless you share it yourself, and it's removed 30 days later, once your records open normally, or when you erase everything.

## Purchases

Ithiri Full Access is bought through the App Store. Apple handles the payment and your card details, and I never see them. Ithiri asks the App Store on your iPhone whether you have a plan, and the answer stays on your iPhone. I only get Apple's usual sales reports, which don't name you.

## What I never do

- Sell, rent or trade your information.
- Show ads or let anyone track you across apps and websites.
- Collect analytics, usage statistics or crash logs myself. Apple's diagnostics are described above.
- Look at your records. I can't: they're on your iPhone or in your own iCloud, and shared ones are sealed.

## Your choices

- Export everything as a spreadsheet from Settings, Import & export.
- Delete your sharing account from Settings, Account. This removes your account and your keys, and takes you out of shared groups, and deletes invites you sent or received. If you signed in with Apple, Ithiri also asks Apple to remove its sign-in for your Apple Account.
- Erase everything from Settings. This deletes all of Ithiri's data on your iPhone, its copy in your iCloud if you used iCloud sync, what it shows on your Apple Watch and widgets, and its Keychain items, including shared-group keys kept in iCloud Keychain. If you're signed in, it deletes your sharing account first, as above. Ithiri then opens like the first time.
- Delete Ithiri from your iPhone to erase all its data from the device.
- Backups you made earlier follow your backup settings, and keep a copy until they're replaced.

## Children

Ithiri is meant for people aged 13 and older. Signing in uses a Google or Apple account, which have their own age rules.

## Changes

If this policy changes, the new version will appear in the app and on ithiri.wasath.site with a new date. A change that affects your data in a meaningful way will be mentioned in the update notes.

## Contact

Questions or requests: wasath.vt@gmail.com
