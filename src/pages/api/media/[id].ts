import { getMedia } from "@js/cms/store";
import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const id = params.id ?? "";
  const media = await getMedia(id);
  if (!media) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(media.bytes.buffer as ArrayBuffer, {
    status: 200,
    headers: {
      "Content-Type": media.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
