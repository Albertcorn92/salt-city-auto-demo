# Salt City Auto & Tire

A fictional North Syracuse repair shop and a reusable static site. Open `index.html` in a browser, or run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000`.

## Duplicate for a client

Line numbers refer to this template. Search for `CLIENT:` if lines have moved.

| Change | File and lines | What to replace |
| --- | --- | --- |
| Brand | `styles.css` 1–19 | Adjust the paper, ink, accent, hover and font variables. Check button contrast after changing colors. |
| Search and text-message preview | `index.html` 6–18 | Set the title, descriptions, real deployed URL and absolute image URL. Replace `assets/shop-preview.jpg`. Keep the fictional demo marked `noindex`; remove that tag for a verified client launch. |
| Business listing | `index.html` 19–37 | Set name, permanent URLs, address, phone, hours and towns in the JSON-LD. Omit closed days from `openingHours`. |
| Header and hero | `index.html` 60–66, 73–83 | Update the two-line wordmark, headline, service area, buttons, hero image, alt text and printed address. |
| Trust and services | `index.html` 86–93, 97–105 | Confirm the rating and service promises, then edit the six service titles and descriptions. |
| Shop photos | `index.html` 110–118 and `assets/` | Add six local photos, change each image path and caption, and remove the gallery demo label. Images crop to 4:3. Add alt text when the caption alone does not describe the photo. |
| Reviews | `index.html` 124–136 | Replace the three samples with approved quotes and the shop’s real Google review link. Update the demo labels and remove `aria-describedby="review-note"` if removing the note. |
| Hours and location | `index.html` 142–157 | Set all seven days, name, street address, phone and directions destination. The map slot is a local illustration. Keep it local for zero third-party requests on load. |
| Footer and mobile bar | `index.html` 165–174 | Repeat the exact business listing, edit towns and copyright, and update both mobile actions. |

Search the whole HTML file for `+13155550199`, `(315) 555-0199`, `destination=`, `.example`, and `Demo` before handoff. Test calling and directions on a phone. The menu in `script.js` needs no client edits.

## Cloudflare Pages

Connect the repository to Pages and choose `main` as the production branch. Select no framework, leave the build command empty, keep the root directory at the repository root and set the build output directory to `/`. Use the assigned HTTPS URL for the demo and the absolute social-preview URLs above. The site has no forms, analytics or remote embeds.
