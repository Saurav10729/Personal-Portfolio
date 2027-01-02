# Personal Portfolio

Saurav Adhikari's portfolio: a small desktop in the browser, with folders for career, skills and projects, a one-page resume, a contact form and day and night wallpapers.

It's a single static HTML page with no framework and no build dependencies beyond Python 3.

## Layout

```
src/
  index.html            the site (HTML, CSS and JS in one file)
  resume_onepage.html   the printable one-page resume
  assets/               images, icons and resume.pdf, served from the site root
scripts/
  build.py              src/ -> dist/ (adds the _headers security file)
  sync_resume.py        copies the one-page resume into the in-site PDF viewer
  make_pdf.sh           prints resume_onepage.html to assets/resume.pdf (headless Chrome)
  og_image.html         the link preview design
  make_og.sh            renders og_image.html to assets/og-window.jpg (headless Chrome)
functions/api/contact.js  Cloudflare Pages function that sends Contact Me messages
email/template.js       the HTML email that function sends
dist/                   the built site, ready to deploy
```

## Edit and deploy

1. Edit `src/index.html`, or `src/resume_onepage.html` for the resume.
2. After a resume change, run `python3 scripts/sync_resume.py` and `sh scripts/make_pdf.sh`.
3. Run `python3 scripts/build.py`.
4. From this folder, run `wrangler pages deploy dist --project-name sauravad --branch main`.
   Running it here, not inside `dist/`, makes wrangler pick up `functions/`.

After changing `scripts/og_image.html`, run `sh scripts/make_og.sh` before building.

To preview locally, run `python3 -m http.server -d dist 8000` and open http://localhost:8000.

## Contact form

Contact Me posts to `/api/contact`, which sends the designed email in `email/template.js` through [Resend](https://resend.com). The function needs two Pages secrets:

```
wrangler pages secret put RESEND_API_KEY --project-name sauravad
wrangler pages secret put CONTACT_TO --project-name sauravad    # the Resend account's email
```

If the function fails or isn't set up, the form falls back to [Web3Forms](https://web3forms.com) (plain email), then to a prefilled email. The Web3Forms access key in `index.html` is a public key by design: it can only deliver messages to the owner's inbox.
