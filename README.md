# Triton Exports website

A plain HTML/CSS site with no build step or framework. Upload the files and it works.

```
index.html     Home page
about.html     About Us
quote.html     Request a Quote form
css/styles.css All colors, fonts and layout (colors are at the top)
js/main.js     Menu, quote form, and the contact email setting
images/        Logo and your photos
```

## Before you go live

1. **Set your email.** Open `js/main.js` and change `CONTACT_EMAIL` on line 5.
   It updates the email shown on every page and where quote requests go.
2. **Quote form.** Requests are sent through Formspree (formspree.io) and emailed to
   kailin@tritonexports.com. The form ID is `FORMSPREE_ID` in `js/main.js`. If Formspree
   ever fails, the visitor's email app opens with the request filled in, so nothing is lost.
   The free plan covers 50 requests a month; Formspree emails a warning when you get close.
3. **Swap in your own photos** (see below).

## Photos

The photos now on the site are free images from Unsplash (unsplash.com/license: free
for commercial use, no credit required), saved in the `images/` folder. The grip sock
photos are by Abigail Ybarra (unsplash.com/@creativecoast). To use your own:

1. Put the file in `images/` (for example `images/hero.jpg`).
2. In the HTML, change the matching `src="images/..."` to your new file name.
3. Update the `alt="..."` text to describe the new photo.

Tall (portrait) photos around 1000 x 1250 px work best. Keep each file under ~400 KB
(https://squoosh.app makes this easy).

## Hosting on GoDaddy

This needs a GoDaddy **Web Hosting** plan (cPanel). The GoDaddy **Website Builder**
(also called Airo / Websites + Marketing) does not let you upload your own code.

1. In GoDaddy, go to **My Products → Web Hosting → Manage → cPanel Admin**.
2. Open **File Manager** and go into the `public_html` folder.
3. Delete any placeholder files GoDaddy put there (like `index.php` or `default.html`).
4. Click **Upload** and upload everything in this `Website` folder, keeping the `css`, `js` and
   `images` folders. (Easiest: zip the folder, upload the zip, then right-click → Extract.)
5. Visit your domain. Turn on free SSL under **cPanel → SSL/TLS Status** if the site
   doesn't show the padlock.

To update the site later, upload the changed file over the old one.

### Alternative: free hosting, GoDaddy domain

You can also host for free on Netlify, Cloudflare Pages or GitHub Pages (drag-and-drop
this folder) and point your GoDaddy domain at it under **Domain → DNS**. This skips paying
for GoDaddy hosting.
