# Maison Aurelia Restaurant Website Template

A premium static restaurant template built with HTML5, clean CSS3, and vanilla JavaScript. It is designed for high-end restaurants, lounges, private dining rooms, chefs, and hospitality brands.

## Project Structure

```text
/index.html
/delivery.html
/pickup.html
/dine-in.html
/css/styles.css
/js/main.js
/images/
/README.md
```

## Features

- Responsive mobile-first layout
- Sticky transparent navbar with scroll state
- Cinematic hero section
- Menu category filters
- Image-led food menu cards with add-to-order buttons
- Separate delivery, pickup, and dine-in ordering pages
- Persistent cart drawer opened from the navbar cart icon
- QR-style dine-in table ordering page
- Featured dish cards
- Responsive gallery with lightbox
- Testimonials auto-slider
- Reservation form UI
- Contact section with embedded Google Map
- Dark-only luxury theme
- Loading screen
- Floating WhatsApp button
- Back-to-top button
- Mobile sticky booking CTA
- Scroll-triggered reveal animations
- Animated counters
- Local optimized SVG assets with lazy loading

## Customization

Edit the main design tokens near the top of `css/styles.css`:

```css
:root {
  --bg: #080d0d;
  --accent: #d6a85e;
  --accent-strong: #f0c978;
  --container: 1180px;
}
```

Update restaurant copy, menu items, contact details, and links directly in `index.html`. Major sections are clearly marked with comments like:

```html
<!-- ===== HERO SECTION START ===== -->
```

Replace images by adding optimized `.webp`, `.avif`, `.jpg`, or `.svg` files in `/images/`, then update the matching `src` paths in `index.html`.

## Performance Notes

- No heavy frameworks are used.
- JavaScript is loaded with `defer`.
- Images below the fold use `loading="lazy"`.
- The hero image is preloaded.
- Animations use CSS transforms and IntersectionObserver for smooth scrolling performance.

## Recommended Production Steps

1. Replace placeholder copy and contact information.
2. Replace local SVG artwork with compressed restaurant photography if available.
3. Connect the reservation form to a booking provider or backend endpoint.
4. Connect the cart drawer and delivery, pickup, and dine-in forms to Stripe, WhatsApp, a POS, or a custom backend.
5. Replace the Google Maps query with the restaurant's exact address.
6. Run Lighthouse and compress any production photos before launch.
