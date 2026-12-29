import { isAdminAuthenticated } from "@js/cms/auth";
import { getCmsContent, resetCmsContent, saveCmsContent } from "@js/cms/store";
import type { CmsContent } from "@js/cms/types";
import type { APIRoute } from "astro";

export const prerender = false;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export const GET: APIRoute = async ({ cookies }) => {
  if (!(await isAdminAuthenticated(cookies))) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }
  const content = await getCmsContent();
  return json({ ok: true, content });
};

export const PUT: APIRoute = async ({ request, cookies }) => {
  if (!(await isAdminAuthenticated(cookies))) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }
  try {
    const payload = (await request.json()) as CmsContent;
    if (!payload || typeof payload !== "object" || !payload.site || !Array.isArray(payload.projects)) {
      return json({ ok: false, error: "Format data CMS tidak valid." }, 400);
    }
    await saveCmsContent(payload);
    return json({ ok: true });
  } catch (err) {
    console.error("[cms] Save error:", err);
    return json({ ok: false, error: "Gagal menyimpan data ke Cloudflare KV." }, 500);
  }
};

export const DELETE: APIRoute = async ({ cookies }) => {
  if (!(await isAdminAuthenticated(cookies))) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }
  await resetCmsContent();
  const content = await getCmsContent();
  return json({ ok: true, content });
};
