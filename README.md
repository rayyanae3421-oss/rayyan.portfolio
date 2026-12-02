# Muhammad Rayyan Khan — Portfolio

A one-page personal portfolio built with plain HTML, CSS and JavaScript.

## How to open the site

1. Make sure the `images` folder is inside this folder and contains exactly these three files:
   - `profile.jpg.png`
   - `cert-seo.jpg.png`
   - `cert-web-development.jpg.png`
2. Double-click `index.html` to open it in your browser. No server, npm install or build step is needed.

The site works offline. An internet connection is only needed to load the Poppins font from Google Fonts; if it is unavailable, the site falls back to a normal sans-serif font.

If an image file is missing, the page shows a clean monogram or "Certificate image" placeholder instead of a broken image icon. Add the three files above with their exact names to replace the placeholders.

## Files

- `index.html` — all page content and sections
- `style.css` — colours, layout, responsive design and animations
- `script.js` — typing animation, mobile menu, scroll reveals, card press-tilt, certificate lightbox, back-to-top button and form message
- `images/` — your profile photo and two certificate images

## Easy edits

- **Colours:** change the values at the top of `style.css` inside `:root`.
- **Text:** edit the paragraphs in `index.html`; each section is marked with a short comment.
- **Contact details:** search `index.html` for `tel:` and `wa.me` to update the phone number and WhatsApp link.
- **Certificates:** keep the two existing cards and update their `data-caption` values if a title changes.

## Contact form

The form has no backend. It validates the three fields in the browser, clears itself, and shows a thank-you message. Nothing is sent or stored. To receive real messages, connect the form to a service such as Formspree or add your own backend later.
