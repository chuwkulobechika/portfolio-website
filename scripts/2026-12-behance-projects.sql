-- Swaps the homepage projects: Jenari stays, four Behance case studies come in.
-- SwapXNext and LightWork AI / Orivfy are unpublished, not deleted. Safe to run more than once.
-- Deploy the code first so /assets/work/* exists. Back up the database before running it live.
--   npx wrangler d1 execute portfolio-db --remote --file scripts/2026-12-behance-projects.sql

UPDATE projects SET published = 0, sort_order = sort_order + 10, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug IN ('swapxnext', 'brand-systems') AND published = 1;

INSERT INTO projects (id, slug, title, short_description, card_headline, tags_json, project_type, platform, role, focus, status_label, year, card_layout, card_image_url, card_image_alt, hero_image_url, hero_image_alt, gallery_json, section_images_json, accent_color, content_markdown, featured, published, sort_order, created_at, updated_at, published_at)
VALUES ('behance-flexwork', 'flexwork', 'Flexwork', 'A mobile app that helps students and other part-time workers find shifts that fit their availability, and helps employers fill them without a long hiring process.', 'Part-time work that fits around the rest of your life.', '["Mobile product", "User research", "Usability testing"]', 'Job marketplace app', 'Mobile app', 'Product design, with Michael Akinkunmi', 'Research, two-sided flows, usability testing', 'Case study project', '2022', 'portrait', '/assets/work/flexwork-card.webp', 'Flexwork screens laid out at an angle: job categories, upcoming jobs and an empty inbox', '/assets/work/flexwork-hero.webp', 'The Flexwork logo beside onboarding, job category and job list screens', '[]', '[{"sectionId": "two-sides-one-app", "url": "/assets/work/flexwork-employer.webp", "alt": "Employer screens in Flexwork: posted jobs, spending, applications, network and messages", "caption": "The employer side: posted jobs, spending, applications and a network of regulars."}, {"sectionId": "sketch-first-then-screens", "url": "/assets/work/flexwork-sketches.webp", "alt": "Four paper sketches of the splash, onboarding, user type and sign-up screens", "caption": "Paper sketches came before any wireframes."}, {"sectionId": "what-testing-changed", "url": "/assets/work/flexwork-heatmaps.webp", "alt": "Heatmaps showing where testers tapped while applying, clocking in, posting a job and adding to a network", "caption": "Maze heatmaps for the four main tasks."}, {"sectionId": "what-testing-changed", "url": "/assets/work/flexwork-home.webp", "alt": "The Flexwork home screen with notes explaining the profile link, filter, saved jobs and job duration", "caption": "The home screen after testing."}]', '#543fe7', '## The premise

Finding a part-time job is slow and tiring, and most of the people doing it are students. Hiring for one is not much better. Restaurants, hotels and event companies need people for short shifts, but they go through the same long process they would use for a permanent role.

Flexwork puts both sides in one app. Workers find shifts by availability and location. Employers post a job, hire, and keep track of the hours. Michael Akinkunmi and I designed it together over five weeks, from research to a tested prototype of more than 50 screens.

## What people told us

We spent four days on interviews and an online survey. We spoke to students and to people who hire, and 92 people answered the survey. Nine in ten were students.

Workers wanted three things: hours that fit their availability, jobs close to home, and weekly pay. They also told us how discouraging it was to be turned away for having no references, or to wait a long time and hear nothing back.

Employers wanted reliable people at short notice and a clear record of hours, because unclear hours turn into arguments about pay.

> Both sides were asking for the same thing: a record they could trust.

## Two sides, one app

That finding shaped the product. Workers clock in and out inside the app, so the hours an employer sees are the hours a worker can point to. After a shift, the employer can rate the person and add them to a network of regulars, which makes the next hire quicker.

### Availability comes first

We compared Flexwork with Indeed, Totaljobs, Reed and a student job site. None of them let employers build a network of people they had already worked with, and two did not let you search by availability. We made both of these central.

### Different homes for different jobs

A worker opens the app to upcoming shifts and recommended jobs. An employer opens it to posted jobs, applications and spending. The layout is shared, and the colour shifts from violet to deep navy so it is always clear which side you are on.

## Sketch first, then screens

We used MoSCoW to agree what had to be in the first version, then mapped the flows for each side before drawing anything. Paper sketches became wireframes, and wireframes became the final interface. We used WCAG 2.0 as our guide for contrast and legibility.

## What testing changed

We tested the prototype on Maze with ten people from our target group. They applied for a job, clocked in, posted a job and added someone to their network.

The results were mixed, which made them useful. In one four-screen task, everyone stayed on the expected path. In the longest, at 14 screens, only a third did. Rating a worker after a shift had a 100% success rate, but 40% of taps landed in the wrong place.

### Two fixes came straight from the heatmaps

- People kept tapping their photo on the home screen, so we made it open their profile.
- People kept missing the radio buttons, so we gave them more padding.

## What I took from it

A finished task can still hide a struggle. Everyone managed to rate a worker, and the success rate alone would have told us it was fine. The missed taps told us it wasn''t.

The process was not a straight line either, and research done properly gave us better ideas faster. Usability testing is underrated, and the 14-screen flow is where the next round should start.', 1, 1, 1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(slug) DO UPDATE SET title = excluded.title, short_description = excluded.short_description, card_headline = excluded.card_headline, tags_json = excluded.tags_json, project_type = excluded.project_type, platform = excluded.platform, role = excluded.role, focus = excluded.focus, status_label = excluded.status_label, year = excluded.year, card_layout = excluded.card_layout, card_image_url = excluded.card_image_url, card_image_alt = excluded.card_image_alt, hero_image_url = excluded.hero_image_url, hero_image_alt = excluded.hero_image_alt, gallery_json = excluded.gallery_json, section_images_json = excluded.section_images_json, accent_color = excluded.accent_color, content_markdown = excluded.content_markdown, published = 1, sort_order = excluded.sort_order, updated_at = excluded.updated_at;

INSERT INTO projects (id, slug, title, short_description, card_headline, tags_json, project_type, platform, role, focus, status_label, year, card_layout, card_image_url, card_image_alt, hero_image_url, hero_image_alt, gallery_json, section_images_json, accent_color, content_markdown, featured, published, sort_order, created_at, updated_at, published_at)
VALUES ('behance-cryptosaif', 'cryptosaif', 'CryptoSaif', 'A mobile app that brings a person''s crypto exchanges and wallets into one place, so they can follow what they own without jumping between apps.', 'Every exchange and wallet, in one portfolio.', '["Mobile product", "Fintech", "UI design"]', 'Crypto portfolio app', 'Mobile app', 'UI design, in a team of three', 'Portfolio overview, charts, dark interface', 'Case study project', '2022', 'portrait', '/assets/work/cryptosaif-card.webp', 'Two phones showing the CryptoSaif home screen and a Bitcoin price chart', '/assets/work/cryptosaif-hero.webp', 'Four CryptoSaif screens: plans, home, Bitcoin chart and portfolio breakdown', '[]', '[{"sectionId": "what-we-learned", "url": "/assets/work/cryptosaif-sketches.webp", "alt": "A tablet showing rough hand-drawn wireframes of ten app screens", "caption": "Early wireframes, drawn by hand."}, {"sectionId": "one-place-to-look", "url": "/assets/work/cryptosaif-portfolio.webp", "alt": "The portfolio screen with a ring chart split between three exchanges and a card for each", "caption": "The portfolio view: one total, split by exchange."}, {"sectionId": "one-place-to-look", "url": "/assets/work/cryptosaif-chart.webp", "alt": "A Bitcoin price chart with a note pointing to the trading indicators menu", "caption": "Trading indicators sit in a menu, away from the main chart."}, {"sectionId": "what-testing-changed", "url": "/assets/work/cryptosaif-home.webp", "alt": "The CryptoSaif home screen with notes explaining balance, exchange switcher, alerts and news", "caption": "The home screen after testing."}]', '#85b899', '## The premise

People who trade crypto often keep it in several places. Each exchange has its own app, its own layout and its own total, so a simple question like "how much do I have?" takes several apps to answer.

CryptoSaif brings those accounts together so a person can see what they own and how it is moving. I designed the interface in a team of three, with Michael Akinkunmi on UX and Lynda Obitolo also on UI. We took it from research to a tested prototype in five weeks.

## What we learned

We interviewed 20 people online about how they manage their crypto, and ran a short survey with 14 responses. Half traded on more than one exchange. When we asked if they would like to manage everything from one app, 43% said yes and another 36% said maybe.

The "maybe" group mattered too. Our research showed people were sceptical about keeping everything secure on one platform. They also said price charts were hard to read, and that they missed price movements because nothing told them.

### Where other apps fell short

We looked at TabTrader, CoinStats and CoinTracker. They covered the basics, but we noted ads in two of them, complicated screens, and limited tools for reading the market.

## One place to look

The portfolio screen answers the main question first. One ring shows the total, split by exchange, and a card below gives the amount held in each. The home screen keeps the balance at the top, then the market, then the news.

### Dark, with one accent

The interface is almost black, with a single soft green for actions. Red and green are kept for price movement, so colour always means something. We used WCAG 2.0 as our guide for contrast.

### Detail when you ask for it

Complex charts were a common complaint, so trading indicators sit in a menu and the chart keeps the space.

### You choose how much to connect

People can link an exchange, track a wallet, or enter their assets by hand. Email verification and two-factor sign-in protect the account.

## What testing changed

We tested the prototype on Maze with people from our target group. Adding an exchange went well: all three testers finished, with 4% of taps missing their target. Adding a coin to the watchlist did not. Three of five finished, and 41% of taps missed.

- Some people left the path because parts of the screen looked tappable but did nothing. We made those parts work.
- People missed the radio buttons, so we gave them more padding.

> Adding a whole exchange was easier than adding one coin to a watchlist.

## What I took from it

These were small tests, so I read them as a direction and not as proof. The lesson I kept is to never assume. If something looks tappable, it should be, and the only way to know what people will tap is to watch them.', 1, 1, 2, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(slug) DO UPDATE SET title = excluded.title, short_description = excluded.short_description, card_headline = excluded.card_headline, tags_json = excluded.tags_json, project_type = excluded.project_type, platform = excluded.platform, role = excluded.role, focus = excluded.focus, status_label = excluded.status_label, year = excluded.year, card_layout = excluded.card_layout, card_image_url = excluded.card_image_url, card_image_alt = excluded.card_image_alt, hero_image_url = excluded.hero_image_url, hero_image_alt = excluded.hero_image_alt, gallery_json = excluded.gallery_json, section_images_json = excluded.section_images_json, accent_color = excluded.accent_color, content_markdown = excluded.content_markdown, published = 1, sort_order = excluded.sort_order, updated_at = excluded.updated_at;

INSERT INTO projects (id, slug, title, short_description, card_headline, tags_json, project_type, platform, role, focus, status_label, year, card_layout, card_image_url, card_image_alt, hero_image_url, hero_image_alt, gallery_json, section_images_json, accent_color, content_markdown, featured, published, sort_order, created_at, updated_at, published_at)
VALUES ('behance-trashit', 'trashit', 'Trashit', 'A mobile app that connects homes, waste pickers and recycling markets in Anambra, Nigeria, so more waste gets sorted, sold and reused.', 'Recycling, designed around the people already doing it.', '["Mobile product", "Field research", "Service design"]', 'Waste and recycling app', 'Mobile app', 'Research, UX and interface design', 'Field research, service mapping, mobile flows', 'Personal project', '2021', 'portrait', '/assets/work/trashit-card.webp', 'Twelve Trashit screens on a pale green background, from sign-up to scanning a bottle and booking a pickup', '/assets/work/trashit-hero.webp', 'Trashit screens for sign-up, choosing scrap, scanning a bottle and recycling facts', '[]', '[{"sectionId": "how-waste-really-moves", "url": "/assets/work/trashit-ecosystem.webp", "alt": "A map of how waste moves from homes and shops through pickers and markets to industry", "caption": "The system as I found it, from homes to pickers, markets and industry."}, {"sectionId": "designing-the-system-first", "url": "/assets/work/trashit-new-ecosystem.webp", "alt": "The redesigned waste map with new steps marked in dark green, including the app, tags, rewards and hauling", "caption": "The redesigned system. Dark green marks what is new."}, {"sectionId": "the-app", "url": "/assets/work/trashit-wireframes.webp", "alt": "Grey wireframes of the main Trashit screens", "caption": "Wireframes for the main screens."}]', '#24724f', '## The premise

A lot of recycling in Anambra already happens. It is done by people walking from street to street, picking out what can be sold. They are called Ndi Alumi, and almost nothing is designed for them.

Trashit is a personal project about that system. I worked on it alone for two months in 2021, from field research to a tested prototype.

## Going to see it

I started with reading, then went to look. I visited Mbuze Obosi, waste sites around Awka, and the Mgbuka markets where scrap is bought and sold. Many workers were protective of what they do, and most did not want pictures taken, so I watched, listened and took notes.

What I found was more organised than it looks from outside. Pickers specialise in plastic, iron, leather or ceramics. They sell to Mgbuka traders, who sort it and sell to brokers, who supply factories.

> The system was already there. It just had no support.

## How waste really moves

I mapped the whole chain to see where it breaks. Two problems stood out. Recyclables get mixed with everything else, so they have to be sorted again and again. And what can''t be sorted is burned or dumped.

### Four people, four problems

- **Homeowners** can''t find a nearby bin, and weekly collection doesn''t come.
- **Waste pickers** walk long distances, are often treated badly, and earn nothing on a bad day.
- **Mgbuka traders** receive mixed waste and never know what the market will pay.
- **Sorters** work ten-hour days and lose pay when they take one off.

## Designing the system first

An app was not my first goal. I redrew the system before drawing any screens, adding rewards for sorting at home, hauling for large loads, and a direct link between homes and buyers. The app came next, because it was the most practical way to connect those parts.

## The app

A homeowner picks the scrap they want to sell, chooses a time, and books a pickup. They earn rewards that move to a wallet, and from there to their bank account.

### Scan to sort

Point the camera at a bottle and the app says what it is made of and how to recycle it. Sorting at home means less mixed waste further down the chain.

### Find a bin

Search shows bins nearby, which answers the first problem homeowners raised.

## Testing it

I ran unmoderated usability tests with six tasks, from signing in with a phone number to scheduling a pickup, then made changes and tested again. People found the navigation smooth and the scrap categories easy to use. One said the rewards would keep them motivated to dispose of waste properly.

## What I took from it

The field visits taught me how the waste industry works at the grassroots, and made the gaps much easier to find. Designing an app was never the goal. It became part of the answer because it made the rest of the new system practical.', 1, 1, 3, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(slug) DO UPDATE SET title = excluded.title, short_description = excluded.short_description, card_headline = excluded.card_headline, tags_json = excluded.tags_json, project_type = excluded.project_type, platform = excluded.platform, role = excluded.role, focus = excluded.focus, status_label = excluded.status_label, year = excluded.year, card_layout = excluded.card_layout, card_image_url = excluded.card_image_url, card_image_alt = excluded.card_image_alt, hero_image_url = excluded.hero_image_url, hero_image_alt = excluded.hero_image_alt, gallery_json = excluded.gallery_json, section_images_json = excluded.section_images_json, accent_color = excluded.accent_color, content_markdown = excluded.content_markdown, published = 1, sort_order = excluded.sort_order, updated_at = excluded.updated_at;

INSERT INTO projects (id, slug, title, short_description, card_headline, tags_json, project_type, platform, role, focus, status_label, year, card_layout, card_image_url, card_image_alt, hero_image_url, hero_image_alt, gallery_json, section_images_json, accent_color, content_markdown, featured, published, sort_order, created_at, updated_at, published_at)
VALUES ('behance-ozone', 'ozone', 'Ozone', 'A mobile app that turns remote sensing data into something a farmer, a doctor or anyone else can look up for the place they live.', 'Climate data for the place you live.', '["Mobile product", "Climate", "Team project"]', 'Climate information app', 'Mobile app', 'UX/UI designer, in a team of 19', 'Making technical data usable', 'Team case study', '2022', 'portrait', '/assets/work/ozone-card.webp', 'Two Ozone screens on yellow: choosing a location on a map, and the weather in Accra', '/assets/work/ozone-hero.webp', 'Four Ozone screens on yellow: two introductions, the location picker and the home screen', '[]', '[{"sectionId": "from-raw-data-to-a-clear-answer", "url": "/assets/work/ozone-screens.webp", "alt": "Three Ozone screens: the last introduction, setting a location and the home screen for Accra", "caption": "Getting started, choosing a place, and the home screen."}]', '#ffc700', '## The premise

Climate change shows up locally, as a failed harvest or a crowded clinic. The data that could help people prepare exists, but it is made for specialists.

Ozone is designed around the UrtheCast Geosys API, a source of remote sensing data, and presents that data by place. A person picks a location, chooses what they want to know, and gets a result they can read, share or print.

This was a large team project. I was one of 19 people on it, led by Unwana Ekpombok, and I worked as a UX/UI designer.

## Who it is for

The project was short, so the research was small: open interviews and app research with about ten people, and a survey with 18 responses. It gave us two people to design for.

- **A maize farmer** who loses crops to drought and pests, and wants to know when to plant and what the soil needs.
- **A doctor** in an understaffed clinic who sees more patients as the climate shifts, and wants evidence to help plan staffing.

They need the same data for very different reasons.

## From raw data to a clear answer

The main flow asks one question at a time: where, which dates, what kind of data, and how to show it. The result can be shared, printed or exported.

### Start with a place

People can let the app find them or choose a spot on the map. The home screen opens on that place, with today''s weather first. It is familiar, so the more technical data has an easy way in.

### Warm, not alarming

Ozone uses a warm yellow, simple line drawings and short sentences, so a serious subject still feels easy to open.

## How we worked

With 19 people on one product, the process had to be shared. We used surveys to understand the problem, defined it together, brainstormed ideas, then moved from task flows to wireframes to final screens. We tested the prototype with users at the end.', 1, 1, 4, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
ON CONFLICT(slug) DO UPDATE SET title = excluded.title, short_description = excluded.short_description, card_headline = excluded.card_headline, tags_json = excluded.tags_json, project_type = excluded.project_type, platform = excluded.platform, role = excluded.role, focus = excluded.focus, status_label = excluded.status_label, year = excluded.year, card_layout = excluded.card_layout, card_image_url = excluded.card_image_url, card_image_alt = excluded.card_image_alt, hero_image_url = excluded.hero_image_url, hero_image_alt = excluded.hero_image_alt, gallery_json = excluded.gallery_json, section_images_json = excluded.section_images_json, accent_color = excluded.accent_color, content_markdown = excluded.content_markdown, published = 1, sort_order = excluded.sort_order, updated_at = excluded.updated_at;
