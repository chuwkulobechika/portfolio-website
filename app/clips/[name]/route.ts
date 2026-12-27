import { env } from "cloudflare:workers";

/**
 * Serves the screen recordings with byte ranges. Safari will not play a video without them,
 * and Cloudflare's static files always answer with the whole file.
 */
export async function GET(request: Request, context: { params: Promise<{ name: string }> }): Promise<Response> {
  const { name } = await context.params;
  if (!/^[a-z0-9-]+\.mp4$/.test(name)) return new Response("Not found", { status: 404 });

  const file = await env.ASSETS.fetch(new URL(`/assets/work/${name}`, request.url));
  if (!file.ok || !file.headers.get("content-type")?.startsWith("video/")) return new Response("Not found", { status: 404 });

  const body = await file.arrayBuffer();
  const size = body.byteLength;
  const headers = new Headers({ "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=86400" });

  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (!range || (!range[1] && !range[2])) return new Response(body, { headers });

  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end || start >= size) {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}
