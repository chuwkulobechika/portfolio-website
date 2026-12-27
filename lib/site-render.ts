import studioTemplate from "@/templates/studio.html?raw";

import { escapeHtml } from "@/lib/markdown";
import { CV_URL, askPanel, closing, dock, signatureSymbol, siteHeader, writtenSignature } from "@/lib/chrome";
import { projectArt } from "@/lib/project-art";
import { shots, type Shot } from "@/lib/shots";
import type { Project } from "@/lib/types";
import type { ImageField, SeoFields, SiteContentMap } from "@/lib/site-content";

const e = escapeHtml;

function section(html: string, className: string, replacement: string): string {
  const pattern = new RegExp(`<section class="${className}[^>]*>[\\s\\S]*?<\\/section>`);
  if (!pattern.test(html)) throw new Error(`Missing ${className} section in site template.`);
  return html.replace(pattern, replacement);
}

function head(html: string, seo: SeoFields, themeColor: string, heroUrl: string, origin: string): string {
  let result = html
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${e(seo.description)}" />`)
    .replace(/<meta name="theme-color" content="[^"]*" \/>/, `<meta name="theme-color" content="${e(themeColor)}" />`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${e(seo.title)}</title>`)
    .replace(/<link rel="preload" href="[^"]*" as="image" fetchpriority="high" \/>/, `<link rel="preload" href="${e(heroUrl)}" as="image" fetchpriority="high" />`);
  const socialImage = seo.socialImageUrl ? new URL(seo.socialImageUrl, origin).href : "";
  const social = socialImage
    ? `<meta property="og:image" content="${e(socialImage)}" /><meta name="twitter:image" content="${e(socialImage)}" /><meta name="twitter:card" content="summary_large_image" />`
    : `<meta name="twitter:card" content="summary" />`;
  result = result.replace("</head>", `<meta property="og:title" content="${e(seo.title)}" /><meta property="og:description" content="${e(seo.description)}" />${social}</head>`);
  return result;
}

/** The opening statement, one span per word so the words can arrive in order. */
function statement(text: string): string {
  return text.trim().split(/\s+/).map((word, i) => `<span style="--i:${i}">${e(word)}</span>`).join(" ");
}

function workedOn(projects: Project[]): string {
  if (!projects.length) return "";
  const links = projects.map((project) => `<a href="/work/${e(project.slug)}/">${e(project.title)}</a>`);
  const list = links.length > 1 ? `${links.slice(0, -1).join(", ")} and ${links.at(-1)}` : links[0];
  return `<p class="intro-work"><strong>Projects I've worked on:</strong> ${list}.</p>`;
}

function demoShot(demo: "sign" | "dial"): string {
  if (demo === "sign") {
    return `<button class="demo demo-sign" type="button" aria-label="Play the signature again" data-sign>${writtenSignature("shot")}</button>`;
  }
  return `<button class="demo demo-dial" type="button" aria-label="Switch between day and night" data-theme-toggle><span class="dial-sky"><i></i></span></button>`;
}

function shotCard(shot: Shot, index: number): string {
  const caption = `<div class="shot-caption"><h3>${e(shot.title)}</h3><p>${e(shot.note)}</p></div>`;
  if ("demo" in shot) return `<li class="shot shot-demo" data-kind="${shot.kind}">${demoShot(shot.demo)}${caption}</li>`;
  const visit = shot.site
    ? `<a class="shot-visit" href="${e(shot.site)}" target="_blank" rel="noopener" data-shot-site><span>Visit ${e(new URL(shot.site).host)}</span><span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a>`
    : "";
  return `<li class="shot" data-kind="${shot.kind}"${shot.site ? " data-live" : ""}><button class="shot-open" type="button" aria-label="Open ${e(shot.title)}" data-shot="${index}"><img src="${e(shot.url)}" alt="${e(shot.alt)}" width="${shot.width}" height="${shot.height}" loading="lazy" /></button>${caption}${visit}</li>`;
}

function shotsSection(): string {
  const filters = ["All", "App", "Web", "Brand", "Live"]
    .map((name, i) => `<button type="button" aria-pressed="${i === 0}" data-filter="${name}">${name}</button>`)
    .join("");
  return `<section class="shots" id="shots" aria-labelledby="shots-title">
    <header class="shots-head"><h2 id="shots-title">Shots</h2><div class="filters" role="group" aria-label="Filter shots">${filters}</div></header>
    <ul class="shot-wall" data-shot-wall>${shots.map(shotCard).join("")}</ul>
    <dialog class="viewer" aria-label="Shot viewer" data-viewer><figure><img alt="" data-viewer-image /><figcaption><strong data-viewer-title></strong><span data-viewer-note></span></figcaption></figure><div class="viewer-actions"><a class="viewer-visit" target="_blank" rel="noopener" hidden data-viewer-site>Visit site <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a><button type="button" data-viewer-prev>Previous</button><button type="button" data-viewer-next>Next</button><button type="button" data-viewer-close>Close</button></div></dialog>
  </section>`;
}

function workSection(projects: Project[], content: SiteContentMap): string {
  const { home } = content;
  const cards = projects
    .map((project) => {
      const facts = [project.projectType || project.platform, project.statusLabel, project.year].filter(Boolean).map(e).join(", ");
      return `<li class="case case-${e(project.cardLayout)}"><a href="/work/${e(project.slug)}/">
        ${projectArt(project)}
        <div class="case-copy"><h3>${e(project.title)}</h3><p>${e(project.cardHeadline)}</p><span>${facts}</span></div>
      </a></li>`;
    })
    .join("");
  return `<section class="cases" id="work" aria-labelledby="work-title">
    <h2 id="work-title">${e(home.workTitle)}</h2>
    ${cards ? `<ul class="case-list" data-cursor-label="View project">${cards}</ul>` : '<p class="work-empty">New work is being prepared. Check back soon.</p>'}
  </section>`;
}

function page(options: { seo: SeoFields; themeColor: string; origin: string; bodyClass: string; styles: string[]; body: string }): string {
  const { seo, themeColor, origin, bodyClass, styles, body } = options;
  const image = seo.socialImageUrl ? new URL(seo.socialImageUrl, origin).href : "";
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${e(seo.description)}" />
    <meta name="theme-color" content="${e(themeColor)}" />
    <title>${e(seo.title)}</title>
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:title" content="${e(seo.title)}" />
    <meta property="og:description" content="${e(seo.description)}" />
    ${image ? `<meta property="og:image" content="${e(image)}" /><meta name="twitter:image" content="${e(image)}" /><meta name="twitter:card" content="summary_large_image" />` : '<meta name="twitter:card" content="summary" />'}
    <link rel="preload" href="/assets/inter-tight-variable.woff2" as="font" type="font/woff2" crossorigin />
    ${styles.map((href) => `<link rel="stylesheet" href="${href}" />`).join("")}
    <script src="/site.js" defer></script>
  </head>
  <body class="${bodyClass}">${signatureSymbol()}
    <a class="skip-link" href="#main">Skip to content</a>
    ${body}
  </body>
</html>`;
}

export function renderHomePage(content: SiteContentMap, projects: Project[], origin: string): string {
  const { home, services, settings } = content;
  return page({
    seo: settings.homeSeo,
    themeColor: settings.themeColor,
    origin,
    bodyClass: "home-page",
    styles: ["/styles.css", "/site.css"],
    body: `${siteHeader(content, "home")}
    <main id="main">
      <section class="intro" aria-labelledby="hero-title">
        <h1 id="hero-title">${statement(home.heroTitle)}</h1>
        <p class="intro-text">${e(home.heroDescription)}</p>
        ${workedOn(projects)}
        <div class="intro-actions"><div class="intro-links"><a class="intro-link" href="${e(home.secondaryCta.href)}">${e(home.secondaryCta.label)}</a><a class="intro-link" href="${CV_URL}" target="_blank" rel="noopener">View CV<span class="visually-hidden"> (PDF, opens in a new tab)</span></a></div><a class="pill pill-solid" href="${e(home.primaryCta.href)}">${e(home.primaryCta.label)}</a></div>
      </section>
      ${workSection(projects, content)}
      ${shotsSection()}
      <section class="bridge" id="studio" aria-labelledby="studio-title"><a href="/studio/">
        <img src="/assets/cutouts/lowbe-ribbon.webp" alt="" width="1400" height="886" loading="lazy" />
        <div><h2 id="studio-title">${e(home.studioEyebrow)}</h2><p>${e(home.studioDescription)}</p><span class="pill">${e(home.studioCta)}</span></div>
      </a></section>
      <section class="person" id="about" aria-labelledby="about-title">
        <h2 id="about-title">${e(home.aboutTitle)}</h2>
        <div class="person-body">${home.aboutParagraphs.map((text) => `<p>${e(text)}</p>`).join("")}</div>
        <div class="person-skills" id="services"><h3>${e(services.title)}</h3><ul>${services.items.map((item) => `<li><strong>${e(item.title)}</strong><span>${e(item.description)}</span></li>`).join("")}</ul></div>
      </section>
    </main>
    ${closing(content, "home")}
    ${dock(content, "home")}
    ${askPanel(content, projects)}`,
  });
}

/** Cards on a turning ring. Scrolling turns it; a small drift keeps it alive. */
function studioRing(content: SiteContentMap): string {
  const { studio } = content;
  const extra: ImageField[] = [
    { url: "/assets/studio-work/ascon-poster.webp", alt: "" },
    { url: "/assets/cutouts/lightwork.webp", alt: "" },
    { url: "/assets/studio-work/chima-portrait.webp", alt: "" },
    { url: "/assets/cutouts/orivfy.webp", alt: "" },
    { url: "/assets/shots/spend-reports.webp", alt: "" },
  ];
  const own = [studio.heroImage, ...studio.experiments.slice(0, 2).map((item) => item.image)];
  const cards = Array.from({ length: Math.max(own.length, extra.length) }, (_, i) => [own[i], extra[i]]).flat().filter((item): item is ImageField => Boolean(item));
  return `<section class="lab" aria-labelledby="studio-hero-title" data-lab><div class="lab-stage">
    <div class="lab-ring" aria-hidden="true" style="--count:${cards.length}" data-lab-ring>${cards.map((image, i) => `<figure style="--i:${i}"><img src="${e(image.url)}" alt="" /></figure>`).join("")}</div>
    <div class="lab-copy"><h1 id="studio-hero-title">${e(studio.heroTitle)}</h1><p>${e(studio.heroDescription)}</p><a class="pill pill-light" href="#experiments">${e(studio.heroPrimaryCta)}</a></div>
  </div></section>`;
}

export function renderStudioPage(content: SiteContentMap, projects: Project[], origin: string): string {
  const { studio, settings } = content;
  let html = head(studioTemplate, settings.studioSeo, settings.themeColor, studio.heroImage.url, origin);
  html = html.replace(/<body class="studio-page">/, `<body class="studio-page">${signatureSymbol()}`);
  html = html.replace(/<header class="site-header studio-header">[\s\S]*?<\/header>/, siteHeader(content, "studio"));
  html = section(html, "studio-hero", studioRing(content));
  const layouts = ["experiment-wide", "experiment-tall", "experiment-offset", "experiment-full"];
  const experiments = studio.experiments
    .map((item, i) => {
      // A last card that would sit alone in a half-empty row takes the full width instead.
      const layout = i === studio.experiments.length - 1 && i % 4 === 0 ? "experiment-full" : layouts[i % 4];
      const title = item.href ? `<a href="${e(item.href)}">${e(item.title)}</a>` : e(item.title);
      const more = item.href ? `<b class="experiment-more" aria-hidden="true">Read why ↗</b>` : "";
      return `<article class="experiment ${layout}${item.href ? " experiment-linked" : ""} reveal-item"><figure><img src="${e(item.image.url)}" alt="${e(item.image.alt)}" loading="lazy" /></figure><div class="experiment-caption"><div><h3>${title}</h3><p>${e(item.description)}</p>${more}</div><span>${e(item.category)}</span></div></article>`;
    })
    .join("");
  html = section(html, "studio-experiments", `<section class="studio-experiments studio-shell" id="experiments" aria-labelledby="experiments-title"><header class="studio-section-heading"><h2 id="experiments-title">${e(studio.experimentsTitle)}</h2><p>${e(studio.experimentsDescription)}</p></header><div class="experiment-grid">${experiments}</div></section>`);
  html = html.replace(/<header class="component-heading">[\s\S]*?<\/header>/, `<header class="component-heading"><h2 id="components-title">${e(studio.componentsTitle)}</h2><p>${e(studio.componentsDescription)}</p></header>`);
  const componentHeaders = studio.componentFeatures.map((item) => `<header><h3>${e(item.title)}</h3><span>${e(item.description)}</span></header>`);
  let componentIndex = 0;
  html = html.replace(/<header><h3>[^<]*<\/h3><span>[^<]*<\/span><\/header>/g, (match) => componentHeaders[componentIndex++] ?? match);
  const words = studio.manifesto.trim().split(/\s+/).map((word) => `<span data-scroll-word>${e(word)}</span>`).join(" ");
  html = section(html, "studio-manifesto", `<section class="studio-manifesto" id="reason" aria-labelledby="reason-title"><div class="manifesto-inner studio-shell"><h2 class="manifesto-copy" id="reason-title" data-scroll-statement>${words}</h2></div></section>`);
  html = section(html, "studio-practice", `<section class="studio-practice studio-shell" aria-labelledby="practice-title"><div class="practice-intro"><h2 id="practice-title">${e(studio.practiceTitle)}</h2><p>${e(studio.practiceDescription)}</p></div><div class="practice-grid">${studio.practices.map((item) => `<article><h3>${e(item.title)}</h3><p>${e(item.description)}</p></article>`).join("")}</div></section>`);
  html = section(html, "studio-contact", "");
  html = html.replace(/<footer class="studio-footer studio-shell">[\s\S]*?<\/footer>/, `${closing(content, "studio")}${dock(content, "studio")}${askPanel(content, projects)}`);
  return html;
}
