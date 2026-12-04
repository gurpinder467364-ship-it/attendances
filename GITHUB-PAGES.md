# Deploy to GitHub Pages — click by click

No git, no command line. Everything is done in your web browser. You'll get a free
`https://` link (which is what makes phone GPS work). Takes about 5 minutes.

> **Do the Firebase step first if you want live mode.** If every staff will punch from
> their own phone, add your Firebase config to `index.html` *before* uploading (see
> "Live mode" at the bottom). For a single shared tablet/PC, skip that and just upload.

---

## Step 1 — Create a GitHub account (skip if you have one)
1. Go to **https://github.com/signup**
2. Enter email, password, a username → verify your email.

## Step 2 — Create a repository
1. Top-right **+** → **New repository**.
2. **Repository name:** `attendance` (or any name).
3. Set it to **Public**.
   - On a free GitHub account, Pages only works on **public** repos.
   - This only makes the *page file* public, not your attendance data (that lives in
     the browser or in Firebase). See the note in "Live mode" about the Firebase key.
4. Leave everything else as-is → **Create repository**.

## Step 3 — Upload the app
1. On the new repo page, click **“uploading an existing file”** (the blue link),
   or **Add file → Upload files**.
2. From this `attendance-deploy` folder, drag these onto the page:
   - **`index.html`** — the app (required).
   - **`manifest.json`**, **`sw.js`**, and the **`icon-*.png`** files — so staff can
     **install it as an app** (“Add to Home Screen” with your logo icon). Recommended.
     Tip: use **Add file → Upload files** and drag the whole set in at once.
   - You don't upload `firestore.rules` or the `.md` guides — they aren't part of the website.
3. Scroll down → **Commit changes**.

## Step 4 — Turn on GitHub Pages
1. In the repo, click **Settings** (top menu).
2. Left sidebar → **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. **Branch:** select **main**, folder **/(root)** → **Save**.
5. Wait 1–2 minutes, then refresh the page. A banner appears:
   **“Your site is live at …”** with your link, e.g.
   `https://YOUR-USERNAME.github.io/attendance/`

## Step 5 — First run
1. Open that link.
2. **Admin Console** → create your admin **PIN**.
3. **Settings** → set your organisation name and default shift times.
4. **Add Staff** → each person gets an ID. Open their **🔗 Link** and send the QR / link
   by WhatsApp or SMS.
5. Staff open the link on their phone → **Punch In / Out**. The first punch asks them to
   allow location — once they tap *Allow*, GPS is saved with every punch.

That's it — your attendance system is live.

---

## Updating the app later
- Go to the repo → click **`index.html`** → the **pencil (Edit)** icon → make changes →
  **Commit changes**. GitHub Pages redeploys automatically in ~1 minute.
- Or **Add file → Upload files** and drop a new `index.html` to replace it.

## Live mode (every staff on own phone, shared data)
1. Create a free Firebase project and copy its config — full steps are in **`DEPLOY.md`**
   (Option B) or inside the app under **Admin → Setup**.
2. Add the config to `index.html` — easiest on GitHub: open the repo → click `index.html`
   → **pencil (Edit)** → near the top replace the `FIREBASE_CONFIG` block with your values
   → **Commit changes**.
3. In the Firebase console → **Firestore → Rules**, paste the contents of
   **`firestore.rules`** → **Publish**.
4. Reload your site — it shows a green **“Live mode”** banner.

> **Is it safe that the Firebase key is in a public file?** Yes. Firebase web API keys are
> designed to live in client code and are not secrets — access is controlled by your
> Firestore rules and anonymous auth, not by hiding the key. Your admin PIN is **not** in
> the file (you set it at runtime), so it is never exposed.

---

## Optional: your own domain
Settings → Pages → **Custom domain** lets you point e.g. `attendance.yourcompany.com`
at the site. GitHub gives free HTTPS for custom domains too.

---

### Quick troubleshooting
- **404 after enabling Pages** — wait 2 minutes and refresh; first deploy is slow. Make
  sure `index.html` is in the repo **root**, not inside a subfolder.
- **Location not captured on phones** — confirm the address starts with `https://`
  (GitHub Pages always does) and the staff tapped **Allow** on the location prompt.
- **Staff link opens the wrong site** — links are generated from whatever URL you open the
  admin console on, so always open the admin console at your real `github.io` link.
