import { authorizeCmsRequest } from "@/lib/admin-auth";
import { listProjects } from "@/lib/cms";
import { getSiteContentMap } from "@/lib/site-content-store";
import { renderStudioPage } from "@/lib/site-render";

export const runtime = "edge";

export async function GET(request: Request): Promise<Response> {
  const preview = new URL(request.url).searchParams.get("preview") === "1";
  if (preview) {
    const auth = await authorizeCmsRequest();
    if (!auth.ok) return auth.response;
  }
  const content = await getSiteContentMap(preview ? "draft" : "published");
  const projects = await listProjects({ publishedOnly: true });
  return new Response(renderStudioPage(content, projects, new URL(request.url).origin), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
