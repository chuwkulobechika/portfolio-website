-- One-off content fix for the live CMS database (portfolio-db).
-- Safe to run more than once. Deploy the code first so /assets/jenari/* exists.
--   npx wrangler d1 execute portfolio-db --remote --file scripts/2026-12-fix-contact-and-jenari.sql

-- 1. Contact email: the old domain does not exist.
UPDATE site_sections SET
  draft_json = replace(draft_json, 'hello@chukwulobechikadibia.com', 'designlowbae@gmail.com'),
  published_json = replace(published_json, 'hello@chukwulobechikadibia.com', 'designlowbae@gmail.com'),
  updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE draft_json LIKE '%hello@chukwulobechikadibia.com%'
   OR published_json LIKE '%hello@chukwulobechikadibia.com%';

-- 2. Jenari cover and homepage card: right description, lighter file.
UPDATE projects SET
  card_image_url = CASE card_image_url WHEN '/media/uploads/f78ab52b-3ae4-4ec6-b8c0-d0676bf77bb6.png' THEN '/assets/jenari/cover.webp' ELSE card_image_url END,
  hero_image_url = CASE hero_image_url WHEN '/media/uploads/4c5e5c17-5099-4255-bfcc-dc828ee6fed2.png' THEN '/assets/jenari/cover.webp' ELSE hero_image_url END,
  card_image_alt = CASE WHEN card_image_alt LIKE '%LifeVault%' THEN 'Jenari app home screen on a phone, showing palm fruit and locust beans for sale in Manchester' ELSE card_image_alt END,
  hero_image_alt = CASE WHEN hero_image_alt LIKE '%LifeVault%' THEN 'Jenari app home screen on a phone, showing palm fruit and locust beans for sale in Manchester' ELSE hero_image_alt END,
  updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'jenari';

-- 3. Jenari gallery: lighter files, missing descriptions, "Jeneri" typo.
UPDATE projects SET gallery_json = (
  SELECT json_group_array(json(item)) FROM (
    SELECT json_set(value,
      '$.alt', CASE
        WHEN coalesce(json_extract(value, '$.alt'), '') <> '' THEN json_extract(value, '$.alt')
        WHEN json_extract(value, '$.url') LIKE '%aadfd4f6-3fd4-4332-971e-445f2ca4f3c3%' THEN 'Two phones showing the Jenari shop and home screens, with the line Farm fresh foodstuffs delivered to your doorstep'
        WHEN json_extract(value, '$.url') LIKE '%fe9dabdb-3142-42c9-b51b-af307d8c41f1%' THEN 'Jenari website on a desktop monitor, listing ugu, red crayfish and shombo marked In Season'
        WHEN json_extract(value, '$.url') LIKE '%4b6b701a-8f64-4140-a34d-2e9e58d007a9%' THEN 'Jenari app category screen with fresh produce, fruits, food bundles and health foods'
        WHEN json_extract(value, '$.url') LIKE '%1c96f2a7-59fe-437b-89c4-7cd5e33e7ef9%' THEN 'Jenari app confirming an item was added to the cart, with a Proceed to checkout button'
        ELSE '' END,
      '$.caption', CASE WHEN trim(json_extract(value, '$.caption')) = 'Jeneri' THEN 'Jenari' ELSE json_extract(value, '$.caption') END,
      '$.url', CASE
        WHEN json_extract(value, '$.url') LIKE '%aadfd4f6-3fd4-4332-971e-445f2ca4f3c3%' THEN '/assets/jenari/app-overview.webp'
        WHEN json_extract(value, '$.url') LIKE '%fe9dabdb-3142-42c9-b51b-af307d8c41f1%' THEN '/assets/jenari/web-products.webp'
        WHEN json_extract(value, '$.url') LIKE '%4b6b701a-8f64-4140-a34d-2e9e58d007a9%' THEN '/assets/jenari/app-categories.webp'
        WHEN json_extract(value, '$.url') LIKE '%1c96f2a7-59fe-437b-89c4-7cd5e33e7ef9%' THEN '/assets/jenari/app-added-to-cart.webp'
        ELSE json_extract(value, '$.url') END
    ) AS item FROM json_each(projects.gallery_json) ORDER BY key
  )
) WHERE slug = 'jenari' AND json_valid(gallery_json);
