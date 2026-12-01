# CartFriend site

Public pages required by Google Play and the App Store, served with GitHub Pages:

| Page | English | Lithuanian |
|---|---|---|
| Home | `/` | `/lt/` |
| Privacy policy | `/privacy.html` | `/lt/privacy.html` |
| Account deletion | `/delete-account.html` | `/lt/delete-account.html` |
| Support | `/support.html` | `/lt/support.html` |
| Join a family (invitation links) | `/join?t=<token>` (language follows the browser) | same page |

Plain HTML/CSS, no build step. The contact email and owner name are set in one place:
`assets/site.js` → `SITE_CONFIG`. Until they are set, the pages say a contact email is coming soon.
The logo is embedded in `assets/site.js` as a data URI, so the repo has no binary files.

Keep the privacy policy in sync with the app when it starts collecting new data
(new fields, analytics, crash reporting, third-party SDKs) and update the "Last updated" date.

## Invitation links

Invitations look like `https://cartfriendapp.com/join?t=<token>`. With the app installed, Android opens
them straight in the app (App Links), verified by `.well-known/assetlinks.json`: it lists the app's
package and the SHA-256 fingerprints of its signing certificates (Play Console → Test and release →
App signing; the debug key for local builds). `.nojekyll` makes GitHub Pages serve the `.well-known`
folder. Without the app, `join.html` shows a Google Play button and an "Open in CartFriend" intent
link for in-app browsers. The page never shows which family invited you.
