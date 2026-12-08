# Maison Rosette Café

Maison Rosette is a neighborhood café concept inspired by the slow, welcoming rhythm of European coffee houses. It pairs carefully made espresso and seasonal drinks with fresh pastries, a warm hello, and a comfortable place to pause. The café name, Paris address, menu, and opening hours in this starter are illustrative; replace them with the real business details before publishing.

## Design principles

1. **Warm, collected palette:** Cream backgrounds, espresso-brown text, dusty rose accents, sage details, and antique-gold highlights carry the vintage café mood across the page.
2. **Editorial typography:** Playfair Display brings a graceful, magazine-like feel to headlines and small notes; DM Sans keeps navigation, menus, and form controls easy to read.
3. **Photography as atmosphere:** A full-width coffee hero and two supporting café / coffee photographs make the welcome, story, and visit sections feel grounded in a real place.
4. **Quiet, tactile details:** Fine borders, dotted menu leaders, a custom floral wordmark, handwritten-style sign-off, and restrained hover motion add character without clutter.
5. **Responsive, comfortable reading:** The wide desktop layouts collapse into a single-column mobile experience, with legible controls, wrapped navigation, and reduced-motion support.
6. **Reviews belong to the experience:** The original review form and display IDs remain in place within a dedicated guest-notes section, styled to match the café rather than feeling like a separate widget.

## Before launch

This checkout is the existing `CommentSecton-3.06` repository, not a separate new repository. The Apps Script endpoint currently referenced by `script.js` is unchanged and has not been redeployed. The `script.js` file was intentionally left untouched, so the new order field is not yet included in POST requests or review cards, and the star-rating selector is not yet wired to filter reviews.

To complete the live review flow safely:

1. Make a separate copy of the original project and Google Sheet, then work from that copy and create its own Apps Script deployment. Do not repoint the current endpoint at the original sheet.
2. In the copied sheet, set column E's header to **What did you order?**. Add three sample review rows there.
3. Update the copy's `script.js` so `postReview` sends the `order` value, `showReviews` displays it, and changing `#rating-filter` filters the reviews while `all` restores every review.
4. Point that copied project's `API` constant at its own deployment URL and test GET and POST against the copied sheet.
5. Replace the illustrative address, hours, menu, and café details in `index.html` with verified business information.
