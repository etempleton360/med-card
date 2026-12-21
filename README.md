![My Med Card](img/banner.jpg)

# 💊 My Med Card

A cute, private wallet card for your medications, allergies, and emergency contacts.

**Everyone who opens the link gets their own blank card.** Info is saved only on that person's phone or computer. There are no accounts, no servers, and no tracking.

## Features
- 💳 Flip card: medical info on the front, meds on the back
- 💊 Med list with dose, how often, time of day, purpose, and past meds
- 🚑 Emergency view: big, high-contrast screen with tap-to-call contacts
- 🖨️ Print a wallet-size card to cut out, plus a full med list for doctor visits
- 📤 Share or copy your list as text
- 💾 Backup and restore with a file
- 📲 Installs to the home screen and works offline

## Put it online with GitHub Pages
1. Create a new **public** repository on GitHub (for example `med-card`).
2. Click **Add file → Upload files** and drag in everything from this folder: `index.html`, `manifest.json`, `sw.js`, `README.md`, and the `icons` and `img` folders.
3. Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Source*, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
5. Wait about a minute. Your link will be `https://YOUR-USERNAME.github.io/med-card/`.

## Install it on a phone
- **iPhone:** open the link in Safari → Share → **Add to Home Screen**
- **Android:** open the link in Chrome → ⋮ → **Install app**

## Updating the app
After changing files, open `sw.js` and bump the number in `medcard-v2` (v3, v4, and so on) so phones pick up the new version.

## Note
This is a personal organizer, not medical advice. Keep it up to date and follow your doctor's and pharmacist's instructions.
