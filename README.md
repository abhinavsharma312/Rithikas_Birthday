# A Little Something — Birthday Website

A mobile-first, romantic birthday microsite made with plain HTML, CSS and JavaScript. It can be hosted on GitHub Pages.

## 1. Personalise the page

Open `index.html` and replace:
- `birthday girl` / `you` with the recipient's preferred name or nickname.
- The sample letter with your own message.
- The three timeline chapters with real milestones and dates.
- The three gallery image filenames if you prefer different names.

Add your media files to `assets/`:
- `photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg` — your photos.
- `background-music.mp3` — music you have permission to use.
- `voice-note.mp3` — your recorded voice message.

Keep the filenames exactly the same, or update the matching paths in `index.html`.

## 2. Configure the YES email (EmailJS)

GitHub Pages serves static files. It cannot send email securely by itself, so this starter uses EmailJS from the browser. The recipient email address is configured in `script.js`, but **you must replace the placeholder**.

1. Create an account at https://www.emailjs.com/.
2. Connect an email service and create an email template.
3. Set the template's recipient / To Email field to `{{to_email}}`.
4. Include `{{answer}}`, `{{page_message}}`, and `{{submitted_at}}` in the template body.
5. Copy the Public Key, Service ID and Template ID into the `CONFIG` object at the top of `script.js`.
6. Replace `REPLACE_WITH_RECIPIENT_EMAIL@example.com` with the email address that should receive the YES confirmation.
7. Restrict the EmailJS public key to your published GitHub Pages domain and configure any available rate limits / anti-abuse controls.

Only the YES choice sends an email. NO displays a playful rotating message and does not send an email. Do not put an email account password, SMTP password, or private API secret in this repository. Browser-side EmailJS uses a public key and is visible to visitors.

Suggested EmailJS template:

Subject: A birthday surprise just got a YES! 💗

Body:
Someone clicked YES on your birthday website.

Answer: {{answer}}
Message: {{page_message}}
Time: {{submitted_at}}

## 3. Test locally

Open `index.html` in a browser. Photo gallery, compliments, bouquet, secret, cake/confetti and NO responses work without email configuration. Background music and voice playback work after you add the audio files. Email works only after EmailJS setup.

## 4. Publish on GitHub Pages

1. Create a GitHub repository, for example `birthday-surprise`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and open the URL shown on the Pages settings screen.

## Privacy and consent note

The YES/NO choices should be genuine choices. This page leaves NO available, does not send a NO email, and does not force or trap the visitor into accepting. Tell the recipient what the YES button means before they click it.
