import { isAdminAuthenticated } from "@js/cms/auth";
import { saveMedia } from "@js/cms/store";
import type { APIRoute } from "astro";

export const prerender = false;

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);
const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!(await isAdminAuthenticated(cookies))) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return json({ ok: false, error: "File gambar tidak ditemukan." }, 400);
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return json({ ok: false, error: "Format harus JPG, PNG, WebP, GIF, atau AVIF." }, 400);
    }
    if (file.size > MAX_BYTES) {
      return json({ ok: false, error: "Ukuran gambar maksimal 4 MB." }, 400);
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const url = await saveMedia(bytes, file.type);
    return json({ ok: true, url });
  } catch (err) {
    console.error("[cms] Upload error:", err);
    return json({ ok: false, error: "Gagal mengunggah gambar." }, 500);
  }
};
