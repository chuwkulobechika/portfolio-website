import { escapeHtml as e } from "@/lib/markdown";
import { SIGNATURE_LINE, SIGNATURE_STROKES, SIGNATURE_VIEWBOX } from "@/lib/signature-paths";
import type { LinkItem, SiteContentMap } from "@/lib/site-content";
import type { Project } from "@/lib/types";

type Page = "home" | "case" | "studio";

/** Tags that build the link preview in chat apps, LinkedIn and X. */
export function shareTags(options: { title: string; description: string; image: string; url: string; siteName: string }): string {
  const { title, description, url, siteName } = options;
  const image = options.image && url ? new URL(options.image, url).href : "";
  const size = image.endsWith("/assets/share-card.jpg")
    ? `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="A name card for Chukwulobe Chikadibia, digital product designer, signed Lowbae" />`
    : "";
  return `<meta property="og:type" content="website" /><meta property="og:site_name" content="${e(siteName)}" /><meta property="og:title" content="${e(title)}" /><meta property="og:description" content="${e(description)}" />${url ? `<meta property="og:url" content="${e(url)}" />` : ""}${
    image ? `<meta property="og:image" content="${e(image)}" />${size}<meta name="twitter:image" content="${e(image)}" /><meta name="twitter:card" content="summary_large_image" />` : '<meta name="twitter:card" content="summary" />'
  }`;
}

/** The public CV. It leaves out the phone number that the private copy carries. */
export const CV_URL = "/cv/Chukwulobe-Ichoku-Product-Designer-CV.pdf";

/** Section links in the CMS are written for the homepage; other pages need the leading slash. */
function pageHref(href: string, page: Page): string {
  return page !== "home" && href.startsWith("#") ? `/${href}` : href;
}

/** Defines the signature once per page; every other mark on the page refers to it. */
export function signatureSymbol(): string {
  return `<svg class="signature-source" width="0" height="0" aria-hidden="true" focusable="false"><defs><symbol id="signature" viewBox="${SIGNATURE_VIEWBOX}"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${SIGNATURE_STROKES}</g></symbol></defs></svg>`;
}

export function signature(className = ""): string {
  return `<svg class="signature ${className}" viewBox="${SIGNATURE_VIEWBOX}" aria-hidden="true" focusable="false"><use href="#signature" /></svg>`;
}

/** A signature that can write itself: the centre line uncovers the real strokes. */
export function writtenSignature(id: string, className = ""): string {
  return `<svg class="signature signature-written ${className}" viewBox="${SIGNATURE_VIEWBOX}" aria-hidden="true" focusable="false" data-written><mask id="ink-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><path d="${SIGNATURE_LINE}" pathLength="1" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" /></mask><g mask="url(#ink-${id})"><use href="#signature" /></g></svg>`;
}

export function siteHeader(content: SiteContentMap, page: Page): string {
  const { navigation: nav, settings } = content;
  const themeToggle = `<button class="theme-toggle" type="button" aria-label="Switch color theme" data-theme-toggle><span class="theme-icon" aria-hidden="true"></span></button>`;
  if (page === "home") {
    return `<header class="intro-bar">
    <a class="intro-signature" href="#top" aria-label="${e(nav.portfolioWordmark)}, home">${writtenSignature("logo")}</a>
    <div class="intro-contact">
      <p><span>${e(content.home.availability)}</span><a href="mailto:${e(settings.contactEmail)}">${e(settings.contactEmail)}</a></p>
      ${themeToggle}
    </div>
  </header>`;
  }
  const cta = page === "studio" ? `mailto:${settings.contactEmail}` : pageHref(nav.headerCta.href, page);
  return `<header class="topbar">
    <a class="topbar-logo" href="/" aria-label="${e(nav.portfolioWordmark)}, home">${signature()}</a>
    <div class="topbar-actions">
      ${themeToggle}
      <a class="topbar-cta" href="${e(cta)}">${e(nav.headerCta.label)}</a>
    </div>
  </header>`;
}

export function dock(content: SiteContentMap, page: Page): string {
  const { navigation: nav } = content;
  const items = nav.primaryLinks
    .map(({ label, href }) => {
      const current = page === "studio" && href.startsWith("/studio") ? ' aria-current="page"' : "";
      const spy = page === "home" && href.startsWith("#") ? ` data-spy="${e(href.slice(1))}"` : "";
      return `<a href="${e(pageHref(href, page))}"${current}${spy}>${e(label)}</a>`;
    })
    .join("");
  return `<nav class="dock" aria-label="Primary navigation">${items}<button class="dock-ask" type="button" aria-expanded="false" aria-controls="ask" data-ask-open>Ask Lowbe</button></nav>`;
}

type Answer = { q: string; a: string; keys: string[]; links?: LinkItem[]; starter?: boolean };

/** Every answer is assembled from copy that is already on the site, so it cannot say anything the site does not. */
function answers(content: SiteContentMap, projects: Project[]): Answer[] {
  const { home, services, settings } = content;
  const email: LinkItem = { label: settings.contactEmail, href: `mailto:${settings.contactEmail}` };
  return [
    {
      q: "What have you worked on?",
      a: projects.length ? "These are the case studies on the site right now." : "New work is being prepared.",
      keys: ["work", "project", "projects", "case", "portfolio", "built", "designed", "experience"],
      links: projects.map((project) => ({ label: project.title, href: `/work/${project.slug}/` })),
      starter: true,
    },
    { q: "Are you open to work?", a: `${home.availability}. Email is the quickest way to start.`, keys: ["open", "available", "availability", "hire", "hiring", "job", "role", "freelance", "fulltime", "time"], links: [email], starter: true },
    { q: "What do you do?", a: `${services.items.map((item) => item.title).join(", ")}.`, keys: ["do", "services", "skills", "help", "offer", "framer"], links: [{ label: "About", href: "/#about" }], starter: true },
    { q: "What is Lowbe Studio?", a: home.studioDescription, keys: ["studio", "lowbe", "lab", "experiments"], links: [{ label: "Lowbe Studio", href: "/studio/" }], starter: true },
    { q: "Who are you?", a: home.aboutParagraphs[0] ?? "", keys: ["who", "about", "yourself", "you", "name"] },
    { q: "Can I see your CV?", a: "Yes, it opens as a PDF.", keys: ["cv", "resume", "résumé", "curriculum", "vitae"], links: [{ label: "Open the CV", href: CV_URL }], starter: true },
    { q: "How do I reach you?", a: "Email works best.", keys: ["contact", "email", "reach", "talk", "call", "message", "mail"], links: [email] },
    ...projects.map((project) => ({
      q: `Tell me about ${project.title}`,
      a: project.shortDescription,
      keys: project.title.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2),
      links: [{ label: "Read the case study", href: `/work/${project.slug}/` }],
    })),
  ];
}

export function askPanel(content: SiteContentMap, projects: Project[]): string {
  const list = answers(content, projects);
  const data = JSON.stringify(list).replaceAll("<", "\\u003c");
  return `<section class="ask" id="ask" role="dialog" aria-labelledby="ask-title" hidden data-ask>
    <header class="ask-head"><h2 id="ask-title">Ask Lowbe</h2><div><button type="button" data-ask-clear>Clear</button><button type="button" data-ask-close>Close</button></div></header>
    <div class="ask-log" role="log" aria-live="polite" tabindex="0" aria-label="Conversation" data-ask-log><p class="ask-reply">Hi. I answer from what is written on this site. No AI, just quick answers.</p></div>
    <div class="ask-chips" data-ask-chips>${list.filter((item) => item.starter).map((item) => `<button type="button" data-ask-q="${e(item.q)}">${e(item.q)}</button>`).join("")}</div>
    <form class="ask-form" data-ask-form><label class="visually-hidden" for="ask-input">Your question</label><input id="ask-input" name="q" autocomplete="off" maxlength="160" placeholder="Ask about work or availability" /><button type="submit">Send</button></form>
    <script type="application/json" data-ask-data data-email="${e(content.settings.contactEmail)}">${data}</script>
  </section>`;
}

/** The name card on its lanyard. Drag it to swing it, press it to turn it over. */
function nameCard(content: SiteContentMap): string {
  const { home, navigation: nav, settings } = content;
  const name = nav.portfolioWordmark.trim().split(/\s+/).map(e).join("<br />");
  return `<div class="lanyard" data-lanyard>
    <span class="lanyard-strap" aria-hidden="true"></span>
    <span class="lanyard-clip" aria-hidden="true"><i></i></span>
    <button class="namecard" type="button" aria-pressed="false" aria-label="Name card for ${e(nav.portfolioWordmark)}. Press to turn it over." data-namecard>
      <span class="namecard-turn">
        <span class="namecard-face namecard-front">
          <span class="namecard-slot"></span>
          <span class="namecard-name">${name}</span>
          <span class="namecard-role">${e(home.heroEyebrow)}<br />${e(nav.studioWordmark)}</span>
          ${writtenSignature("card", "namecard-signature")}
        </span>
        <span class="namecard-face namecard-back">
          <span class="namecard-slot"></span>
          <span class="namecard-status">${e(home.availability)}</span>
          <span class="namecard-email">${e(settings.contactEmail)}</span>
          ${signature("namecard-signature")}
        </span>
      </span>
    </button>
  </div>`;
}

/** Closing section and footer, shared by every page. */
export function closing(content: SiteContentMap, page: Page): string {
  const { home, studio, navigation: nav, settings } = content;
  const title = page === "studio" ? studio.contactTitle : home.contactTitle;
  const footerLinks = [...nav.footerExplore, ...nav.footerStudio.filter((item) => item.href !== "#top"), ...nav.socialLinks];
  return `<section class="closing" id="contact" aria-labelledby="contact-title">
    <div class="closing-inner">
      <div class="closing-copy">
        <h2 id="contact-title">${e(title)}</h2>
        <p>${e(home.contactDescription)}</p>
        <div class="closing-actions">
          <a class="pill pill-solid" href="mailto:${e(settings.contactEmail)}">${e(home.contactButton)}</a>
          <button class="pill" type="button" data-copy="${e(settings.contactEmail)}"><span data-copy-label>Copy email</span></button>
          <a class="pill" href="${CV_URL}" target="_blank" rel="noopener">View CV<span class="visually-hidden"> (PDF, opens in a new tab)</span></a>
        </div>
        <p class="closing-email">${e(settings.contactEmail)}</p>
      </div>
      ${nameCard(content)}
      <img class="closing-letter" src="/assets/cutouts/letter.webp" width="480" height="373" alt="" loading="lazy" decoding="async" />
    </div>
  </section>
  <footer class="endmark">
    <p>${e(nav.copyright)}<span>${e(nav.footerSubtitle)}</span></p>
    <nav aria-label="Footer navigation">${footerLinks.map((item) => `<a href="${e(pageHref(item.href, page))}">${e(item.label)}</a>`).join("")}<a href="#top">Back to top</a></nav>
  </footer>`;
}
