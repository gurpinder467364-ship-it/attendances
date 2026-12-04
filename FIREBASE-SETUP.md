# Firebase “Live mode” setup — every click

Do this when you want **every staff member to punch from their own phone and all share the
same data**. It takes about 8 minutes and is free (the free “Spark” plan is plenty for an
attendance app).

Your app needs exactly three things from Firebase:
1. A **Firestore** database (where staff, punches and settings are stored).
2. **Anonymous authentication** (lets each phone connect without a login).
3. Your project's **web config** (pasted into `index.html`).

---

## Part 1 — Create the project

1. Go to **https://console.firebase.google.com** and sign in with a Google account.
2. Click **Create a project** (or **Add project**).
3. **Project name:** type something like `staff-attendance` → **Continue**.
4. **Google Analytics:** turn the toggle **OFF** (not needed) → **Continue**.
5. Click **Create project**, wait for it to finish → **Continue**.

---

## Part 2 — Create the Firestore database

1. Left sidebar → **Build → Firestore Database**.
2. Click **Create database**.
3. **Location:** pick the region closest to you — e.g. **asia-south1 (Mumbai)** for India.
   ⚠️ You **cannot change this later**, so choose your nearest region.
4. **Rules / mode:** choose **Start in production mode** → **Next / Create**.
   (We'll paste the correct rules in Part 5 — production mode just means “locked until you
   set rules”, which is what we want.)
5. Wait for the empty database to appear. Done — leave it, go to Part 3.

> Make sure it's **Firestore Database**, not “Realtime Database”. The app uses Firestore.

---

## Part 3 — Turn on Anonymous sign-in

1. Left sidebar → **Build → Authentication**.
2. Click **Get started**.
3. Open the **Sign-in method** tab.
4. In the providers list click **Anonymous**.
5. Switch the **Enable** toggle **ON** → **Save**.

Without this step the app will connect but show “insufficient permissions”.

---

## Part 4 — Get your web config

1. Top-left, click the **⚙ gear** next to “Project Overview” → **Project settings**.
2. Stay on the **General** tab and scroll down to **Your apps**.
3. Click the **web icon** `</>`.
4. **App nickname:** type `attendance`. **Do NOT** tick “Also set up Firebase Hosting”.
   → **Register app**.
5. Firebase shows a code block containing `const firebaseConfig = { ... }`.
   **Copy the whole `{ ... }` object.** It looks like this (your values will differ):

   ```js
   const firebaseConfig = {
     apiKey: "AIzaSyB....",
     authDomain: "staff-attendance-xxxx.firebaseapp.com",
     projectId: "staff-attendance-xxxx",
     storageBucket: "staff-attendance-xxxx.firebasestorage.app",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```
6. Click **Continue to console** (you can re-open this screen anytime from
   ⚙ → Project settings → Your apps).

---

## Part 5 — Paste the config into `index.html`

You can edit the file on your computer, or directly on GitHub after uploading.

1. Open `index.html` in a text editor (Notepad is fine), or on GitHub click the file →
   the **pencil (Edit)** icon.
2. Near the top, find this block:

   ```js
   const FIREBASE_CONFIG = {
     // apiKey: "....",
     // authDomain: "yourproject.firebaseapp.com",
     // projectId: "yourproject",
     // storageBucket: "yourproject.appspot.com",
     // messagingSenderId: "....",
     // appId: "...."
   };
   ```

3. Replace **everything between the `{` and `}`** with your copied values (no `//`), e.g.:

   ```js
   const FIREBASE_CONFIG = {
     apiKey: "AIzaSyB....",
     authDomain: "staff-attendance-xxxx.firebaseapp.com",
     projectId: "staff-attendance-xxxx",
     storageBucket: "staff-attendance-xxxx.firebasestorage.app",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```

   - Keep each line ending in a comma, with `"quotes"` around every value.
   - Paste exactly what the console gave you — don't hand-edit the `storageBucket`
     (new projects end in `.firebasestorage.app`, that's correct).
4. **Save** (or on GitHub: **Commit changes**).

---

## Part 6 — Publish the security rules

1. Back in Firebase → **Build → Firestore Database** → **Rules** tab.
2. Delete what's there and paste the contents of **`firestore.rules`** (in this folder):

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```
3. Click **Publish**.

This lets any device that connected (via Anonymous auth) read and write attendance — fine
for an internal team.

---

## Part 7 — Verify it works

1. Open your hosted site (your `github.io` link). At the very top you should now see a
   **green “Live mode — shared across all devices”** banner instead of the orange demo one.
2. Go to **Admin Console → Add Staff** and add one person.
3. Back in Firebase → **Firestore Database → Data** tab: you should see a **`staff`**
   collection appear with that person in it. 🎉
4. Open the same site on your phone — the staff you added shows there too. That confirms
   data is shared across devices.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Orange “Demo mode” banner still showing | The config wasn't saved, or `projectId` is empty/misspelled. Re-check Part 5, then hard-refresh the page. |
| “Could not connect to the database” on load | A value in the config is wrong or has a missing quote/comma. Copy the whole object fresh from Part 4. |
| Punch/add fails · “Missing or insufficient permissions” | Rules not published (Part 6) **or** Anonymous auth not enabled (Part 3). |
| Nothing appears in Firestore “Data” | You're still in Demo mode (no green banner), or you're looking at “Realtime Database” instead of “Firestore Database”. |
| Data not shared between phones | Confirm the green Live-mode banner on **both** devices and that both open the same hosted `https://` link. |

---

## Cost & limits
The free **Spark** plan allows ~50,000 reads and ~20,000 writes per day and 1 GB stored —
far more than an attendance app uses. You never need to add a credit card for this.

*Firebase web API keys are not secrets — they're meant to live in client code. Your data is
protected by the rules above plus authentication, not by hiding the key.*
