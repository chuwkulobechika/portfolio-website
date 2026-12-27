import { escapeHtml as e } from "@/lib/markdown";
import type { Project } from "@/lib/types";

type Piece = { file: string; at: string };

/** Hand-placed compositions for projects that have cut-out artwork. Others use their CMS image. */
const COMPOSITIONS: Record<string, { ground: string; alt: string; pieces: Piece[] }> = {
  jenari: {
    ground: "#d97745",
    alt: "Two phones showing the Jenari app, surrounded by ugu leaves, palm fruit and locust beans",
    pieces: [
      { file: "palm-fruit", at: "--l:3%;--t:7%;--w:25%;--d:-26" },
      { file: "ugu", at: "--l:73%;--t:-7%;--w:33%;--d:-16" },
      { file: "jenari-phones", at: "--l:15%;--t:4%;--w:70%;--d:14" },
      { file: "locust-beans", at: "--l:77%;--t:68%;--w:19%;--d:-34" },
    ],
  },
  swapxnext: {
    ground: "#e1c83c",
    alt: "A hand holding a phone with the SwapXNext transfer screen",
    pieces: [{ file: "swapxnext-phone", at: "--l:25%;--t:21%;--w:48%;--d:12" }],
  },
  "brand-systems": {
    ground: "#c9bbf3",
    alt: "Launch pages for LightWork AI and Orivfy, overlapping",
    pieces: [
      { file: "lightwork", at: "--l:3%;--t:8%;--w:50%;--d:-14" },
      { file: "orivfy", at: "--l:46%;--t:26%;--w:51%;--d:18" },
    ],
  },
};

export function hasProjectArt(project: Project): boolean {
  return project.slug in COMPOSITIONS;
}

export function projectArt(project: Project, hero = false): string {
  const art = COMPOSITIONS[project.slug];
  const className = `art${hero ? " art-hero" : ""} art-${e(project.slug)}`;
  if (art) {
    return `<figure class="${className}" role="img" aria-label="${e(art.alt)}" style="background:${art.ground}" data-art>${art.pieces.map(({ file, at }) => `<img src="/assets/cutouts/${file}.webp" alt="" style="${at}"${hero ? "" : ' loading="lazy"'} />`).join("")}</figure>`;
  }
  const url = (hero ? project.heroImageUrl : "") || project.cardImageUrl || project.heroImageUrl;
  const alt = hero ? project.heroImageAlt || project.cardImageAlt : project.cardImageAlt;
  return `<figure class="${className} art-photo" style="background:${e(project.accentColor)}">${url ? `<img src="${e(url)}" alt="${e(alt)}"${hero ? ' fetchpriority="high"' : ' loading="lazy"'} />` : ""}</figure>`;
}
