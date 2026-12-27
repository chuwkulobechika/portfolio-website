// Saves the public pages as plain files that any static host can serve (used for Vercel).
//   npm run dev            (in one terminal)
//   node scripts/export-static.mjs https://chukwulobe.vercel.app
//   cd out && vercel link --project chukwulobe && vercel deploy --prod
// Admin, login and API routes are left out on purpose: those need the Cloudflare database.
import fs from "node:fs/promises";
import path from "node:path";

const origin = process.argv[2]?.replace(/\/$/, "");
if (!origin?.startsWith("https://")) throw new Error("Pass the public address, e.g. https://example.vercel.app");
const local = process.env.LOCAL_URL ?? "http://localhost:5173";
const out = path.resolve("out");

await fs.rm(out, { recursive: true, force: true });
await fs.cp("public", out, { recursive: true, filter: (file) => !file.endsWith(".DS_Store") });

const queue = ["/"];
const seen = new Set(queue);
while (queue.length) {
  const route = queue.shift();
  const response = await fetch(local + route);
  if (!response.ok) throw new Error(`${route} answered ${response.status}`);
  const html = (await response.text()).replaceAll(local, origin).replaceAll('src="/clips/', 'src="/assets/work/'); // static hosts send byte ranges themselves
  await fs.mkdir(path.join(out, route), { recursive: true });
  await fs.writeFile(path.join(out, route, "index.html"), html);
  for (const [, href] of html.matchAll(/href="(\/(?:work|studio)\/[^"#?]*)/g)) {
    const next = href.endsWith("/") ? href : `${href}/`;
    if (seen.has(next) || /\.[a-z0-9]+\/$/i.test(next)) continue;
    seen.add(next);
    queue.push(next);
  }
}

const pages = [...seen].sort();
await fs.writeFile(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((page) => `<url><loc>${origin}${page}</loc></url>`).join("")}</urlset>\n`);
await fs.writeFile(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await fs.writeFile(path.join(out, "404.html"), `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="robots" content="noindex" /><title>Page not found | Chukwulobe Chikadibia</title><link rel="icon" href="/favicon.svg" type="image/svg+xml" /><link rel="stylesheet" href="/styles.css" /><link rel="stylesheet" href="/site.css" /></head><body><main style="min-height:100vh;display:grid;place-content:center;justify-items:start;gap:1.25rem;padding:2rem"><h1 style="margin:0;font-size:clamp(2rem,6vw,4rem)">This page isn’t here.</h1><p style="margin:0">The link may be old or mistyped.</p><a class="pill pill-solid" href="/">Go to the homepage</a></main></body></html>\n`);
await fs.writeFile(path.join(out, "vercel.json"), JSON.stringify({
  trailingSlash: true,
  redirects: [
    { source: "/work/", destination: "/#work", permanent: false },
    { source: "/work/lifevault/", destination: "/work/jenari/", permanent: true },
  ],
  headers: [
    { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] },
    { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
  ],
}, null, 2));
console.log(`${pages.length} pages\n${pages.join("\n")}`);
