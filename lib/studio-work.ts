import type { SectionImage } from "@/lib/types";

export type StudioWork = {
  slug: string;
  title: string;
  summary: string;
  type: string;
  role: string;
  year: string;
  site?: string;
  accent: string;
  hero: { url: string; alt: string; width: number; height: number };
  story: string;
  images: SectionImage[];
};

const image = (sectionId: string, file: string, alt: string, caption: string): SectionImage => ({
  sectionId,
  url: `/assets/studio-work/${file}.webp`,
  alt,
  caption,
});

/** Studio write-ups, in the order "next" moves through them. Kept short: what it is, and why it went that way. */
export const studioWork: StudioWork[] = [
  {
    slug: "ascon",
    title: "Ascon",
    summary: "A crypto trading platform: one landing page with a strong first impression, and a calm product behind it.",
    type: "Website and product design",
    role: "Visual direction, landing page, product screens",
    year: "2026",
    accent: "#ff6a2b",
    hero: { url: "/assets/studio-work/ascon-website.webp", alt: "Laptop on an orange velvet seat showing the Ascon landing page, with a glowing eclipse behind the headline", width: 1800, height: 1200 },
    story: `## Three directions first

We tried three landing pages before settling: black with the product cut off at the side, navy with cyan, and a plain white one. They were clear, but you could swap the logo and use them for almost any trading app.

## Why the eclipse

We wanted one picture people would remember. An eclipse gave us that: a dark centre that keeps the headline readable, and a bright edge that pulls the eye to it. The product rises from underneath, so the drama leads straight to the real thing.

Orange does one job. It marks the next step, on the website and inside the product.

## Quieter inside

A landing page can shout. A dashboard should not. Inside, the glow disappears and the screen goes back to black and grey, so the balance, the chart and gains or losses stand out.

Adding money is split into three steps: amount, coin, then confirm. The fee and the amount you receive sit beside the first step, before you commit. The figures in these screens are sample data.`,
    images: [
      image("three-directions-first", "ascon-directions", "Three early Ascon landing pages side by side: black and orange, navy and cyan, and white", "The three directions we moved on from."),
      image("why-the-eclipse", "ascon-hero", "Ascon landing page with a yellow eclipse behind the headline and the dashboard rising below it", "The direction we chose."),
      image("quieter-inside", "ascon-dashboard", "Desktop monitor showing the Ascon dashboard with a balance, a candlestick chart and wallet cards", "The dashboard."),
      image("quieter-inside", "ascon-fund-wallet", "Laptop on a dark reflective surface showing the Ascon screen for adding money to a wallet", "Adding money, one step at a time."),
    ],
  },
  {
    slug: "mossman",
    title: "Mossman Integrated Farm",
    summary: "A website for a Nigerian farm with six divisions, designed to show how they all feed each other.",
    type: "Website",
    role: "Design, copy edits, build with Claude Code",
    year: "2026",
    site: "https://mossman-farm.vercel.app",
    accent: "#156745",
    hero: { url: "/assets/studio-work/mossman-hero.webp", alt: "Mossman website homepage with a farmer working in low sunlight and cards for piggery and poultry", width: 1800, height: 1125 },
    story: `## The job

Mossman raises poultry, pigs and fish, grows crops, farms maggots and makes its own feed. Listed one after another, that sounds like six small businesses. The website had to make it feel like one farm.

I designed it in Figma first, then built it with Claude Code so the movement could be judged in a real browser.

## Start with the land

The page opens on a person working in low light, not on a chart or a logo. The green, cream and warm photos come from the same place. Two small cards introduce piggery and poultry straight away, so nobody has to guess what the farm does.

"Plan a visit" is the main action. For a farm, seeing it is stronger than reading about it.

## Six divisions, one place

Each division could have had its own page. We kept them together behind tabs, so you can move from poultry to fisheries without losing your place. Every tab uses the same layout, with one large photo and a short explanation.

## The idea that ties it together

> Nothing wasted. Everything connected.

This section was not in the first design. We added it because it is the real story: crops become feed, feed raises the animals, their waste feeds the larvae, and the larvae become feed again. Five short steps explain what six separate descriptions could not.

## Movement with a reason

Headlines rise in line by line, the founder's words light up as you read, and the photo gallery can be dragged. The movement is slow because the subject is. If someone has asked their device for less motion, it drops to simple fades.

On phones, the divisions can be swiped, and the five steps become short rows so the page does not drag on.

## A footer worth reaching

The last screen asks people to come and see the farm, then ends on the name at full width. It also works out whether the farm is open right now, using Lagos time.

## What is left

- Connect the newsletter form to a mailing service.
- Add the farm's real social links.
- Test it on more real phones.`,
    images: [
      image("six-divisions-one-place", "mossman-divisions", "Farm divisions section with tabs, a large photo of hens and smaller photos of fisheries and piggery", "One layout for all six divisions."),
      image("the-idea-that-ties-it-together", "mossman-loop", "Cream section titled Nothing wasted. Everything connected. with five steps from crops to BSF larvae", "How the farm feeds itself."),
      image("movement-with-a-reason", "mossman-phone", "Two phone screens of the Mossman website: the opening screen and the farm divisions", "The same page on a phone."),
      image("a-footer-worth-reaching", "mossman-footer", "Dark green footer with the word Mossman in very large cream letters", "The name closes the page."),
    ],
  },
  {
    slug: "chima",
    title: "Chima Uzochukwu-Obi",
    summary: "A one-page profile for a corporate and finance lawyer, built to be trusted quickly.",
    type: "Website",
    role: "Design and build",
    year: "2026",
    site: "https://chima-law-profile.vercel.app",
    accent: "#a8391f",
    hero: { url: "/assets/studio-work/chima-law.webp", alt: "Lawyer website homepage with a large portrait and the headline Corporate law. Financial markets.", width: 1800, height: 1012 },
    story: `## A person before a firm

Law websites often open with scales, columns and long promises. This one opens with Chima: a large portrait, four words about the work, and one plain sentence. You know who this is and what they do before you scroll.

## Quiet on purpose

The page stays close to white, charcoal and one brick red, which is saved for small markers and the way to get in touch. There is no movement competing with the words. In this field, calm reads as confidence.

## Proof, not claims

Practice areas stay folded until you want the detail, so the page is quick to scan. Published writing gets its own section and links out, because an article someone can read says more than an adjective.`,
    images: [
      image("quiet-on-purpose", "chima-areas", "Practice areas listed as three folded rows, above a charcoal section titled From Lagos to New York", "Detail opens when you ask for it."),
      image("proof-not-claims", "chima-writing", "Selected writing section listing three legal publications, each with a link arrow", "Writing that can be checked."),
    ],
  },
];
