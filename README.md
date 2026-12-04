# ⏱ Staff Attendance

A simple, professional staff attendance system. Staff punch **in** and **out** from their
own phones — each punch records the **time automatically** and the **GPS location**. Admins
create staff IDs, hand out personal links/QR codes, set each person's shift, and export
attendance reports for payroll.

One self-contained file (`index.html`). No build step, no server to run.

---

## Features

- **Punch in / out from any phone** — personal link or QR code, no login for staff.
- **Automatic time + GPS location** captured on every punch (with a map link in reports).
- **Admin console (PIN-protected)**
  - Add staff — a unique Staff ID is generated automatically (e.g. `RAJ-5349`).
  - Generate a personal punch **link + QR code** for each person.
  - Set per-person **shift start / end** and **grace minutes** (drives the “late” flag).
  - **Dashboard** — present / absent / late counts and who is currently punched in.
  - **Reports** — filter by date range and staff, see hours worked and late status,
    **export CSV**.
- **Works offline** on a single device, or **live across all phones** with free Firebase.
- Clean, responsive UI with light & dark themes.

---

## Quick start

### Single shared device (no setup)
Open `index.html`, go to **Admin Console**, set a PIN, and add staff. Everyone punches on
that one device. Data is saved locally in the browser.

### Every staff on their own phone (recommended)
Host it on HTTPS and connect a free Firebase database so all devices share the same data.
Phone GPS only works over `https://`.

See **[GITHUB-PAGES.md](GITHUB-PAGES.md)** for a click-by-click free hosting guide, or
**[DEPLOY.md](DEPLOY.md)** for other hosts and the full Firebase setup. The same setup
steps are also built into the app under **Admin → Setup**.

---

## How staff use it

1. The admin sends each person their **link** or **QR code**.
2. The staff member opens it on their phone (bookmark it for next time).
3. They tap **Punch In** when they arrive and **Punch Out** when they leave.
4. The first punch asks permission to use location — tap **Allow** once.

---

## Files in this folder

| File | What it's for |
|------|---------------|
| `index.html` | The whole app. This is the only file the website needs. |
| `README.md` | This page (shown on the GitHub repo front page). |
| `GITHUB-PAGES.md` | Click-by-click free deployment on GitHub Pages. |
| `DEPLOY.md` | Deployment options + full Firebase “live mode” setup. |
| `firestore.rules` | Security rules to paste into Firebase (live mode only). |

---

## Notes

- **Admin PIN** protects the console in the browser; it's convenience security, not
  bank-grade. Don't share the link publicly if your data is sensitive.
- **Firebase web API keys are not secrets** — they're meant to live in client code; access
  is controlled by the Firestore rules and anonymous auth, so a public `index.html` is fine.
- No staff passwords anywhere — personal links carry only a staff ID (e.g. `#s=RAJ-5349`).

---

*Single-file web app · Local (localStorage) or live (Firebase) · GPS requires HTTPS.*
