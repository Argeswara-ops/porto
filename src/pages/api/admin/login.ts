import { createAdminSession, verifyAdminPassword } from "@js/cms/auth";
import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, url }) => {
  try {
    const body = (await request.json()) as { password?: string };
    const password = typeof body.password === "string" ? body.password : "";
    const result = verifyAdminPassword(password);
    if (!result.ok) {
      return new Response(JSON.stringify({ ok: false, error: result.error }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
    await createAdminSession(cookies, url.protocol === "https:");
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Request tidak valid." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
};
