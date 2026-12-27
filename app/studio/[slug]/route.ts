import { listProjects } from "@/lib/cms";
import { renderStudioWork } from "@/lib/render";
import { getSiteContentMap } from "@/lib/site-content-store";
import { studioWork } from "@/lib/studio-work";

export const runtime = "edge";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }): Promise<Response> {
  const { slug } = await context.params;
  const index = studioWork.findIndex((work) => work.slug === slug);
  if (index < 0) return new Response("Not found", { status: 404 });
  const [projects, content] = await Promise.all([listProjects({ publishedOnly: true }), getSiteContentMap("published")]);
  return new Response(renderStudioWork(studioWork[index], studioWork[(index + 1) % studioWork.length], projects, content, new URL(request.url).origin), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
