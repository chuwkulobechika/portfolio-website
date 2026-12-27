-- Adds the Azaarah case study after the other homepage projects. Safe to run more than once.
-- Deploy the code first so /assets/work/azaarah-* exists. Back up the database before running it live.
--   npx wrangler d1 execute portfolio-db --remote --file scripts/2026-12-azaarah-project.sql

INSERT INTO projects (id, slug, title, short_description, card_headline, tags_json, project_type, platform, role, focus, status_label, year, card_layout, card_image_url, card_image_alt, hero_image_url, hero_image_alt, gallery_json, section_images_json, accent_color, content_markdown, featured, published, sort_order, created_at, updated_at, published_at)
VALUES ('project-azaarah', 'azaarah', 'Azaarah', 'A concept storefront for a fashion and textile house, designed in Figma and built as a working site, from the first scroll to the order confirmation.', 'An online shop as unhurried as the clothes it sells.', '["E-commerce", "Web design", "Motion"]', 'Fashion storefront', 'Responsive website', 'Design and front-end build', 'Visual direction, shopping flow, motion', 'Concept, live site', '2026', 'wide', '/assets/work/azaarah-card.webp', 'Azaarah Golden Hour collection page, with a man in a cream suit standing in low evening light', '/assets/work/azaarah-card.webp', 'Azaarah Golden Hour collection page, with a man in a cream suit standing in low evening light', '[]', '[{"sectionId": "black-gold-and-very-little-else", "url": "/assets/work/azaarah-hero.webp", "alt": "Azaarah homepage with the headline Woven in Legacy, Worn in Light above folded silk and linen", "caption": "The opening screen: black, one line of gold, and the cloth."}, {"sectionId": "motion-with-a-set-of-rules", "url": "/assets/work/azaarah-home.mp4", "alt": "Screen recording scrolling the Azaarah homepage and switching between its three collections", "caption": "Scrolling the homepage and switching collections. No sound."}, {"sectionId": "every-click-goes-somewhere", "url": "/assets/work/azaarah-product.webp", "alt": "Product page for the Cashmere Cocoon Coat with colour, size and quantity choices beside a close photograph", "caption": "The product page, with a size chosen."}, {"sectionId": "from-bag-to-order", "url": "/assets/work/azaarah-bag.mp4", "alt": "Screen recording adding the Shoreline Linen Gown to the bag and opening the bag from the side", "caption": "Adding a gown from the Golden Hour collection, then opening the bag. No sound."}, {"sectionId": "from-bag-to-order", "url": "/assets/work/azaarah-checkout.webp", "alt": "First checkout step with contact and address fields beside an order summary for two pieces", "caption": "The first checkout step, with the order beside it."}, {"sectionId": "the-same-shop-on-a-phone", "url": "/assets/work/azaarah-phone.webp", "alt": "Two phone screens: the Azaarah homepage and the Shoreline Linen Gown product page", "caption": "The homepage and a product page on a phone."}]', '#2a1d17', '## The premise

Azaarah is a concept storefront for a fashion and textile house. It started with one question: can an online shop feel as unhurried as the clothes it sells?

I designed the storefront in Figma, then built it as a working site with Claude Code. You can open it at [azaarah.vercel.app](https://azaarah.vercel.app). The prices and product stories are sample content. You can shop all the way from browsing to an order confirmation, but nothing is charged.

## Black, gold and very little else

The photographs carry the colour: burgundy silk, moss velvet, warm wood. So the interface stays black, with gold for the few things that need attention and a cream panel where the page needs a change of light.

Headlines are set in Cormorant Garamond, a light serif with a graceful italic. Prices, labels and forms use plain sans-serif type, because that is where people need to read quickly.

> The clothes speak softly, so the interface has to speak softer.

## Motion with a set of rules

Slow movement suits this brand, but slow controls are only annoying. I split the two. Page entrances and image reveals take their time. Buttons, menus and quantity controls answer quickly.

Every movement takes its duration and easing from one shared list, from 75 to 600 milliseconds, so nothing feels like it came from a different site.

### When less motion is better

If someone has asked their device to reduce motion, the smooth scrolling switches off and the page scrolls normally.

## Every click goes somewhere

The Figma file was one long page. A shop needs more than that, so I extended the same direction to everything a visitor might click: three collections, nine products, a lookbook, the atelier, and a form for booking a visit.

### Choosing a piece

The product page keeps the photograph large and the decisions in one column: colour, size, quantity, then the bag. Forget to pick a size and the page asks for one beside the size buttons.

## From bag to order

Adding a piece shows a short message with a link to the bag, so people can keep browsing. The bag slides in from the side with the total and the amount left before free delivery. Remove something by mistake and you can undo it.

Checkout has three steps: information, delivery and payment. The order summary stays in view on desktop, and finished steps can be reopened.

## The same shop on a phone

On a phone, the page becomes one column and the bag opens from the bottom of the screen, closer to the thumb. Text, prices and the main button keep their size.

## What I would do next

- **Ask for a size in quick add.** Adding from a product card picks a middle size for you. That is fast, but clothing deserves the question.
- **Photograph each piece properly.** Every product uses one photograph, cropped closer for the detail views. A real shop would need the back, the fabric and the fit.
- **Test it with shoppers.** I have not run usability sessions on this yet, so the checkout is where I would start.', 1, 1, 5, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(slug) DO UPDATE SET title = excluded.title, short_description = excluded.short_description, card_headline = excluded.card_headline, tags_json = excluded.tags_json, project_type = excluded.project_type, platform = excluded.platform, role = excluded.role, focus = excluded.focus, status_label = excluded.status_label, year = excluded.year, card_layout = excluded.card_layout, card_image_url = excluded.card_image_url, card_image_alt = excluded.card_image_alt, hero_image_url = excluded.hero_image_url, hero_image_alt = excluded.hero_image_alt, gallery_json = excluded.gallery_json, section_images_json = excluded.section_images_json, accent_color = excluded.accent_color, content_markdown = excluded.content_markdown, published = 1, sort_order = excluded.sort_order, updated_at = excluded.updated_at;
