-- Adds the Unified Wallet case study after Azaarah. Safe to run more than once.
-- Deploy the code first so /assets/work/wallet-* exists. Back up the database before running it live.
--   npx wrangler d1 execute portfolio-db --remote --file scripts/2026-12-unified-wallet-project.sql

INSERT INTO projects (id, slug, title, short_description, card_headline, tags_json, project_type, platform, role, focus, status_label, year, card_layout, card_image_url, card_image_alt, hero_image_url, hero_image_alt, gallery_json, section_images_json, accent_color, content_markdown, featured, published, sort_order, created_at, updated_at, published_at)
VALUES ('project-unified-wallet', 'unified-wallet', 'Unified Wallet', 'A prototype for paying from the bank accounts you already have, without moving your money into another wallet first.', 'Pay from any account you already have.', '["Fintech", "Mobile product", "Prototype"]', 'Payments app', 'Mobile app', 'Product direction and design', 'Account linking, payment flow, uncertain states', 'Working prototype', '2026', 'wide', '/assets/work/wallet-hero.webp', 'Three Unified Wallet screens: connecting GTBank, the home screen with two linked accounts, and choosing one to pay from', '/assets/work/wallet-hero.webp', 'Three Unified Wallet screens: connecting GTBank, the home screen with two linked accounts, and choosing one to pay from', '[]', '[{"sectionId": "linking-should-feel-serious", "url": "/assets/work/wallet-connect.webp", "alt": "Two Unified Wallet screens: a searchable list of banks, and the permissions shown before connecting GTBank", "caption": "Choosing a bank, then reading what the app will be able to do."}, {"sectionId": "linking-should-feel-serious", "url": "/assets/work/wallet-link-phone.mp4", "alt": "Screen recording linking an OPay account with an account number and a one-time code", "caption": "Linking OPay as a second account. No sound."}, {"sectionId": "you-choose-what-pays", "url": "/assets/work/wallet-choose.webp", "alt": "Two Unified Wallet screens: choosing GTBank or OPay to pay from, and a review showing the fee and total", "caption": "OPay cannot cover this payment, so it says so."}, {"sectionId": "you-choose-what-pays", "url": "/assets/work/wallet-pay-phone.mp4", "alt": "Screen recording of a ₦40,000 payment from GTBank, from the home screen to Payment confirmed", "caption": "A payment from start to confirmation. No sound."}, {"sectionId": "when-the-bank-goes-quiet", "url": "/assets/work/wallet-unknown.webp", "alt": "Unified Wallet screen reading We’re confirming your payment, with a warning not to pay again yet", "caption": "What people see when the bank does not answer."}]', '#f0b48a', '## The premise

Many people in Nigeria keep money in more than one place: a salary account, a digital bank, a backup for when the first one is down. Before paying for anything, they have to work out which app to open.

Unified Wallet puts those accounts in one place. You link what you already have, choose which account pays, and the money stays with your bank until you approve a payment.

This is a working prototype. I wrote the product direction and guided the design, and built it with Claude Code as a mobile app with its own server. Every bank, balance and payment in it is simulated. The bank names and logos make the demo recognisable, and none of those banks are partners.

## Connect, don''t replace

Nigeria does not need one more balance to top up. So the home screen says where the money really is: "held at your banks". There is one total, the linked accounts below it, and one main action, Pay.

If a balance cannot be read, the app says so. It never shows a zero in its place.

## Linking should feel serious

My first version linked a bank in a single tap. It was quick, and it felt wrong. Nobody should be able to add a bank account that casually.

Now you choose the bank, read what the app will be able to do, enter the account number, and confirm a one-time code. Seeing a balance and starting a payment are listed separately, because they are very different things to agree to.

### Cards people already know

People recognise their card before they read its name. I asked for each card to follow the bank''s physical one, from GTBank''s orange facets to OPay''s green bridge. There are 16 simulated banks and wallets, and you can search for yours.

## You choose what pays

After the amount, every linked account appears with its balance. If one cannot cover the payment, it stays visible and says why. The app does not pick for you.

The review screen then shows the recipient, the account, the fee and the full amount leaving it. On a ₦40,000 payment, that is ₦40,025, shown before you approve anything.

## When the bank goes quiet

This is the hardest moment in the app. Sometimes a bank does not say whether a payment went through, and the worst thing an app can do is guess.

> "Payment sent" is not the same as "payment received", and the app should never pretend it is.

So the app says what it knows: the money may or may not have left, it is still checking, and you should not pay again yet. Pending, failed and reversed payments each have their own wording too. Only a confirmed payment gets the green tick.

## What I would do next

- **Talk to people first.** The idea rests on assumptions about how people use several accounts. I have not tested them with users yet.
- **Test trust, not only speed.** I want to know whether people would link a second bank, and what would stop them.
- **Check it with real partners.** A live version would need licensed payment partners and proper legal advice.', 1, 1, 6, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(slug) DO UPDATE SET title = excluded.title, short_description = excluded.short_description, card_headline = excluded.card_headline, tags_json = excluded.tags_json, project_type = excluded.project_type, platform = excluded.platform, role = excluded.role, focus = excluded.focus, status_label = excluded.status_label, year = excluded.year, card_layout = excluded.card_layout, card_image_url = excluded.card_image_url, card_image_alt = excluded.card_image_alt, hero_image_url = excluded.hero_image_url, hero_image_alt = excluded.hero_image_alt, gallery_json = excluded.gallery_json, section_images_json = excluded.section_images_json, accent_color = excluded.accent_color, content_markdown = excluded.content_markdown, published = 1, sort_order = excluded.sort_order, updated_at = excluded.updated_at;
