# ResQTag

A simple offline emergency QR code generator. Fill in your info, hit generate, and you get a QR code that packs your emergency details (blood type, allergies, meds, emergency contacts, etc.) right into the code itself — no server, no database, no internet needed once the page is loaded.

## Why

If something happens to you and you can't talk, whoever finds you can scan the code and immediately see the stuff that actually matters: who to call, what you're allergic to, what conditions you have. That's it. That's the whole idea.

## How it works

1. **Personal Info** — your name, blood type, DOB, and emergency contacts.
2. **Medical Info** — allergies, conditions, meds, organ donor status, and any notes for responders.
3. **QR Code** — generates a QR code with everything encoded directly in it (using [qrcodejs](https://github.com/davidshimjs/qrcodejs)), plus a printable card version.

Nothing gets sent anywhere. All the data lives in your browser and gets baked straight into the QR code.

## Files

- `index.html` — the page structure
- `styles.css` — all the look and feel
- `script.js` — the logic (form handling, QR generation, download, print)

Keep these three in the same folder — `index.html` loads the other two as relative files.

## Running it

Just open `index.html` in a browser. No build step, no install, nothing to run.

## Notes

- The QR code holds plain text, so anyone who scans it can read your info — don't put anything in there you wouldn't want a stranger to see.
- "Download" saves the QR as a PNG. "Print Card" gives you a clean printable card layout (try sticking it on your phone case or wallet).
