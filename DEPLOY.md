# Staff Attendance — Deployment Guide

This folder is a ready-to-deploy build. It contains:

- **`index.html`** — the whole app (one file, no build step).
- **`firestore.rules`** — security rules to paste into Firebase (live mode only).
- **`DEPLOY.md`** — this guide.

---

## Which mode do you need?

| | Demo / Kiosk mode | Live mode |
|---|---|---|
| **Setup** | None | Free Firebase project |
| **Devices** | One shared tablet/PC | Every staff on their own phone |
| **Data** | Saved on that one device | Shared across all devices |
| **GPS location** | Works if hosted on HTTPS | Works (hosted on HTTPS) |

> **GPS needs HTTPS.** Phone browsers only give location to pages served over `https://`. Every host below gives you HTTPS automatically. Opening the file directly (double-click) works for testing but will **not** capture location.

---

## Option A — Fastest deploy (Netlify Drop) · ~2 minutes

1. Go to **https://app.netlify.com/drop**
2. Drag this **`attendance-deploy`** folder onto the page.
3. You get a live HTTPS link instantly (e.g. `https://your-site.netlify.app`).
4. Open it → **Admin Console** → set your PIN → add staff.

This runs in **Demo mode** (single shared device). For every-staff-on-own-phone, also do "Turn on Live mode" below.

### Other one-click hosts (all free, all HTTPS)
- **GitHub Pages** — create a repo, upload `index.html`, enable Pages in Settings.
- **Cloudflare Pages** — connect a repo or drag-drop a folder.
- **Vercel** — drag-drop or import a repo.

---

## Option B — Turn on Live mode (each staff, own phone, shared data)

### 1. Create a free Firebase project
1. Open **https://console.firebase.google.com** → **Add project** (name it anything).
2. **Build → Firestore Database → Create database** → **Start in production mode** → pick a region.
3. **Build → Authentication → Get started → Sign-in method** → enable **Anonymous**.
4. **Project settings (⚙) → Your apps → Web (`</>`)** → register an app → copy the `firebaseConfig` object.

### 2. Paste the config into `index.html`
Open `index.html` in any text editor (Notepad works). Near the top find:

```js
const FIREBASE_CONFIG = {
  // apiKey: "....",
  ...
};
```

Replace it with your copied values (remove the `//`):

```js
const FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "yourapp.firebaseapp.com",
  projectId: "yourapp",
  storageBucket: "yourapp.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123...:web:abc..."
};
```

Save the file. The app will now show a green **"Live mode"** banner.

### 3. Set the database rules
In Firebase → **Firestore Database → Rules**, paste the contents of **`firestore.rules`** (in this folder) → **Publish**.

### 4. Deploy
Use **Option A** above (Netlify Drop / GitHub Pages / etc.) to host the updated folder on HTTPS.

---

## Day-to-day use

1. **Admin Console** → add each staff member (they get an auto ID like `RAJ-5349`).
2. Set each person's **shift start / end** and **grace minutes** when adding or editing them.
3. Open a staff member's **🔗 Link** → send the **QR code or link** by WhatsApp / SMS / email.
4. Staff tap their link → **Punch In / Punch Out**. Time + GPS are captured automatically.
5. **Reports** tab → choose a date range → **Export CSV** for payroll.

### First-run tips
- The first time you open the Admin Console it asks you to **create a PIN**. Keep it safe — you can change it in **Settings**.
- In **Settings** you can set org name, default shift times, and make **location mandatory** (block a punch if GPS fails).

---

## Security notes (read before going live)

- The **admin PIN** protects the console in the browser; it is not bank-grade security. Don't publish the link publicly if your attendance data is sensitive.
- The starter `firestore.rules` trust any anonymous device. That's fine for an internal team. If you later need stronger control (e.g. only your devices can write), tighten those rules in the Firebase console.
- Staff links contain only the staff ID (e.g. `#s=RAJ-5349`) — no passwords.

---

*Single-file app · Demo mode (localStorage) + optional Firebase live mode · GPS requires HTTPS.*
