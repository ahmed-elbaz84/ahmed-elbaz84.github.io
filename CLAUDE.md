# مصروفات البيت (personal household expenses app)

The owner is not a developer. Reply in Egyptian Arabic, in plain language.
This is the owner's **personal** project. It has nothing to do with Consultancy Group work: never put it on the company site or the company's Firebase.

**The app moved on 25 Nov 2026 to https://masrofat-elbeit.github.io (repo `masrofat-elbeit/masrofat-elbeit.github.io`). Work on the app there.** This copy only shows a "moved" card that carries each user's numbers to the new address, and sends new visitors there. Keep it working for people who have not moved yet, and keep the CIB rate bot (`rate.json`) here: the new app reads it.

Read `HANDOVER.md` first. It has the full status, the data model, the sync and encryption design, and what is left to do.

## Essentials
- Single file app: `index.html` (+ `manifest.webmanifest`, `sw.js`, icons, `qr.png`). There is no build step.
- This old copy is still served at https://ahmed-elbaz84.github.io via GitHub Pages from `main`. The owner expects every change to be committed and pushed to `main`.
- Bump `CACHE` in `sw.js` on every change so phones pick up the new version.
- Never change the localStorage key `masrofat_elbeit_app_v1` or the data shape without a migration. Real user data lives there.
- Firebase (email/password) sync here loads only for people who already signed in on this device (`FB_USED`). Synced data is encrypted on the device with a key derived from each user's password, so the owner cannot read other users' data. Keep it that way.
- Test over http://localhost with Playwright at phone size. Don't create accounts on the real Firebase while testing.

## Other app in this repo
- `logy/` only redirects to Atelier Logy's new home, https://maltaha91115.github.io (repo `maltaha91115/maltaha91115.github.io`). Work on that app there.
- `superclean/` is a separate app (Super Clean, the owner's wife's cleaning-products shop). Read `superclean/HANDOVER.md` before touching it, and bump `CACHE` in `superclean/sw.js` on every change there.
- `promo/` is «صانع الإعلانات», a video ad maker for the owner's wife (cafes, restaurants, schools...). Read `promo/HANDOVER.md`; bump `CACHE` in `promo/sw.js` on every change.
- `kids/` is «خطوة خطوة», the owner's learning app for his two young sons (real photos, Arabic + English, stages by mastery, parents' panel). Read `kids/HANDOVER.md`; bump `CACHE` in `kids/sw.js` on every change. Never commit photos, names or voices of the children: they stay on the device.
- `shop/` is the owner's demo copy of the Atelier Logy app with no Atelier Logy name, logo or photos (app name «حور» / «Hoor», «تطبيق حور», logo `shop/logo.svg`). It is for showing people: sample data only, `FB_CONFIG=null`, no Firebase, localStorage keys start with `shopdemo_`. Bump `CACHE` in `shop/sw.js` and `APP_VERSION` in `shop/index.html` together on every change there. To bring in newer features from Atelier Logy, copy its `index.html` and re-apply the renaming (never copy the real `FB_CONFIG`).
