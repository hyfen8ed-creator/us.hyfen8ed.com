# US — Unified Source (`us.hyfen8ed.com`)

**Truth, Grace, Love** — A free, installable PWA for couples by **hyFen8ed**.

## Features
- **Custom Room Code + 4-Digit PIN** (create your own code & sign in from any phone)
- **Live Two-Phone Sync** via free Firebase Firestore (automatically runs in Local Mode until configured)
- **Pure Black & White Light / Dark Mode** + full-app dynamic color schemes per partner
- **Couple Icon Photo Upload** (tap the `US` badge or open Settings)
- **Grace & Bandwidth Meter** (`100%`, `75%`, `50%`, `25%`, and `⚠️ 0% · NOT TODAY ⚠️`)
- **Quick Drops** with timestamps, Voice-to-Text, and one-tap **"Got It"**
- **Shared Tasks** & **RSD-Safe Timeout + 3-Step Repair Ritual**

---

## 3-Step Go-Live Setup (100% Free)

### 1. Enable GitHub Pages
1. Open this repo on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick **`main`** and **`/ (root)`**, then click **Save**.

### 2. Point `us.hyfen8ed.com` DNS
In your domain registrar DNS settings for `hyfen8ed.com`, add a **CNAME** record:
- **Host / Name:** `us`
- **Target / Value:** `hyfen8ed-creator.github.io`

Once DNS propagates, check **Enforce HTTPS** in GitHub Pages settings.

### 3. Turn On Live Two-Phone Sync (Free Firebase)
1. Go to [Firebase Console](https://console.firebase.google.com/) and sign in with `hyfen8ed@gmail.com`.
2. Create a project (or open your existing one) → **Build → Firestore Database → Create database** (Start in test mode or allow read/write on `us_spaces/{code}`).
3. Go to **Project Settings (gear icon) → Your apps → Web (`</>`)** and copy your `firebaseConfig`.
4. Paste those 6 values into `firebase-config.js` and commit — live two-phone sync turns on automatically!
