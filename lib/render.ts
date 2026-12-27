import type { Project } from "@/lib/types";
import { escapeHtml, renderMarkdown } from "@/lib/markdown";
import { askPanel, closing, dock, signatureSymbol, siteHeader } from "@/lib/chrome";
import { hasProjectArt, projectArt } from "@/lib/project-art";
import { defaultSiteContent, type SiteContentMap } from "@/lib/site-content";
import type { StudioWork } from "@/lib/studio-work";

function metaItem(label: string, value: string): string {
  if (!value) return "";
  return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`;
}

function galleryMarkup(project: Project): string {
  if (!project.galleryImages.length) return "";
  return `<section class="case-section case-gallery-section" id="gallery" data-case-section>
    <h2>Selected screens and details.</h2>
    <div class="case-gallery">
      ${project.galleryImages
        .map(
          (image) => `<figure><img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt)}" loading="lazy" />${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ""}</figure>`,
        )
        .join("\n")}
    </div>
  </section>`;
}

type StoryPage = {
  title: string;
  description: string;
  accent: string;
  back: { href: string; label: string };
  meta: string;
  hero: string;
  tocLabel: string;
  toc: Array<{ id: string; label: string }>;
  story: string;
  next: { href: string; kicker: string; title: string } | null;
};

function storyPage(page: StoryPage, projects: Project[], content: SiteContentMap, origin: string): string {
  const { navigation: nav, settings } = content;
  const e = escapeHtml;
  const shareImage = origin && settings.homeSeo.socialImageUrl ? e(new URL(settings.homeSeo.socialImageUrl, origin).href) : "";
  const share = `<meta property="og:title" content="${e(page.title)} | ${e(nav.portfolioWordmark)}" /><meta property="og:description" content="${e(page.description)}" />${shareImage ? `<meta property="og:image" content="${shareImage}" /><meta name="twitter:image" content="${shareImage}" /><meta name="twitter:card" content="summary_large_image" />` : ""}`;
  const next = page.next
    ? `<a class="next-project" href="${e(page.next.href)}"><div><span>${e(page.next.kicker)}</span><strong>${e(page.next.title)}</strong></div><span class="next-arrow" aria-hidden="true">↗</span></a>`
    : "";
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${e(page.description)}" />
    <meta name="theme-color" content="${e(settings.themeColor)}" />
    <title>${e(page.title)} | ${e(nav.portfolioWordmark)}</title>
    ${share}
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preload" href="/assets/inter-tight-variable.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/case-study.css" />
    <link rel="stylesheet" href="/site.css" />
    <script src="/script.js" defer></script>
    <script src="/site.js" defer></script>
  </head>
  <body class="case-page project-dynamic" style="--project-accent:${e(page.accent)}">
    ${signatureSymbol()}<a class="skip-link" href="#case-content">Skip to content</a>
    ${siteHeader(content, "case")}
    <main class="case-main" id="case-content">
      <section class="case-hero">
        <a class="back-link" href="${e(page.back.href)}"><span aria-hidden="true">←</span> ${e(page.back.label)}</a>
        <div class="case-title-grid"><div><h1>${e(page.title)}</h1></div><p class="case-summary">${e(page.description)}</p></div>
        <dl class="case-meta">${page.meta}</dl>
        ${page.hero}
      </section>
      <div class="case-layout">
        <aside class="case-index"><nav aria-label="${e(page.tocLabel)}"><p>On this page</p>${page.toc.map((item) => `<a href="#${e(item.id)}">${e(item.label)}</a>`).join("")}</nav></aside>
        <article class="case-story">${page.story}</article>
      </div>
      ${next}
    </main>
    ${closing(content, "case")}
    ${dock(content, "case")}
    ${askPanel(content, projects)}
  </body>
</html>`;
}

export function renderCaseStudy(project: Project, nextProject: Project | null, projects: Project[] = [], content: SiteContentMap = defaultSiteContent, origin = ""): string {
  const story = renderMarkdown(project.contentMarkdown, project.sectionImages);
  const toc = [
    ...story.toc,
    ...(project.galleryImages.length ? [{ id: "gallery", label: "Gallery" }] : []),
  ];
  const heroImage = project.heroImageUrl || project.cardImageUrl;
  return storyPage(
    {
      title: project.title,
      description: project.shortDescription,
      accent: project.accentColor,
      back: { href: "/#work", label: "Selected work" },
      meta: `${metaItem("Project", project.projectType)}${metaItem("Platform", project.platform)}${metaItem("Role", project.role)}${metaItem("Status", project.statusLabel)}${metaItem("Year", project.year)}`,
      hero: hasProjectArt(project) || heroImage ? projectArt(project, true) : "",
      tocLabel: "Case study chapters",
      toc,
      story: `${story.html}${galleryMarkup(project)}`,
      next: nextProject ? { href: `/work/${nextProject.slug}/`, kicker: "Next project", title: nextProject.title } : null,
    },
    projects,
    content,
    origin,
  );
}

/** A short studio write-up: what was made and why it went the way it did. */
export function renderStudioWork(work: StudioWork, next: StudioWork, projects: Project[], content: SiteContentMap, origin: string): string {
  const story = renderMarkdown(work.story, work.images);
  const site = work.site
    ? `<div><dt>Live site</dt><dd><a href="${escapeHtml(work.site)}" target="_blank" rel="noopener">${escapeHtml(new URL(work.site).host)} <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a></dd></div>`
    : "";
  return storyPage(
    {
      title: work.title,
      description: work.summary,
      accent: work.accent,
      back: { href: "/studio/#experiments", label: "Lowbe Studio" },
      meta: `${metaItem("Project", work.type)}${metaItem("Studio work", work.role)}${metaItem("Year", work.year)}${site}`,
      hero: `<figure class="studio-hero-shot"><img src="${escapeHtml(work.hero.url)}" alt="${escapeHtml(work.hero.alt)}" width="${work.hero.width}" height="${work.hero.height}" fetchpriority="high" /></figure>`,
      tocLabel: "On this page",
      toc: story.toc,
      story: story.html,
      next: { href: `/studio/${next.slug}/`, kicker: "Next studio project", title: next.title },
    },
    projects,
    content,
    origin,
  );
}
