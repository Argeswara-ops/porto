import { env } from "cloudflare:workers";

import { DEFAULT_CMS_CONTENT } from "./defaults";
import type { CmsContent } from "./types";

interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

const CONTENT_KEY = "cms:content:v1";
const MEDIA_PREFIX = "cms:media:";

// Fallback in-memory map if KV is somehow unavailable during an isolated test/dev check.
const memoryFallback = new Map<string, string>();

function getKV(): KVLike | null {
  try {
    const binding = (env as Record<string, unknown> | undefined)?.SESSION as KVLike | undefined;
    if (binding && typeof binding.get === "function" && typeof binding.put === "function") {
      return binding;
    }
  } catch {
    // cloudflare:workers env unavailable outside worker runtime
  }
  return null;
}

export async function kvGet(key: string): Promise<string | null> {
  const kv = getKV();
  if (kv) return kv.get(key);
  return memoryFallback.get(key) ?? null;
}

export async function kvPut(key: string, value: string, ttlSeconds?: number): Promise<void> {
  const kv = getKV();
  if (kv) {
    await kv.put(key, value, ttlSeconds ? { expirationTtl: ttlSeconds } : undefined);
    return;
  }
  memoryFallback.set(key, value);
}

export async function kvDelete(key: string): Promise<void> {
  const kv = getKV();
  if (kv) {
    await kv.delete(key);
    return;
  }
  memoryFallback.delete(key);
}

/** Merge saved KV content with defaults so newly added fields are always populated. */
export async function getCmsContent(): Promise<CmsContent> {
  try {
    const raw = await kvGet(CONTENT_KEY);
    if (!raw) return DEFAULT_CMS_CONTENT;
    const saved = JSON.parse(raw) as Partial<CmsContent>;
    return {
      site: {
        ...DEFAULT_CMS_CONTENT.site,
        ...saved.site,
        socials: {
          ...DEFAULT_CMS_CONTENT.site.socials,
          ...saved.site?.socials,
        },
      },
      profile: {
        ...DEFAULT_CMS_CONTENT.profile,
        ...saved.profile,
      },
      home: {
        ...DEFAULT_CMS_CONTENT.home,
        ...saved.home,
      },
      techStack: Array.isArray(saved.techStack) ? saved.techStack : DEFAULT_CMS_CONTENT.techStack,
      projects: Array.isArray(saved.projects) ? saved.projects : DEFAULT_CMS_CONTENT.projects,
      posts: Array.isArray(saved.posts) ? saved.posts : DEFAULT_CMS_CONTENT.posts,
      experience: Array.isArray(saved.experience)
        ? saved.experience
        : DEFAULT_CMS_CONTENT.experience,
      education: Array.isArray(saved.education) ? saved.education : DEFAULT_CMS_CONTENT.education,
      hki: Array.isArray(saved.hki) ? saved.hki : DEFAULT_CMS_CONTENT.hki,
      media: {
        ...DEFAULT_CMS_CONTENT.media,
        ...saved.media,
      },
    };
  } catch (err) {
    console.error("[cms] Failed to read KV content, falling back to defaults:", err);
    return DEFAULT_CMS_CONTENT;
  }
}

export async function saveCmsContent(content: CmsContent): Promise<void> {
  await kvPut(CONTENT_KEY, JSON.stringify(content));
}

export async function resetCmsContent(): Promise<void> {
  await kvDelete(CONTENT_KEY);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function saveMedia(bytes: Uint8Array, contentType: string): Promise<string> {
  const id = crypto.randomUUID().replaceAll("-", "");
  const payload = JSON.stringify({ contentType, data: bytesToBase64(bytes) });
  await kvPut(`${MEDIA_PREFIX}${id}`, payload);
  return `/api/media/${id}`;
}

export async function getMedia(
  id: string,
): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  if (!/^[a-zA-Z0-9_-]{8,64}$/.test(id)) return null;
  const raw = await kvGet(`${MEDIA_PREFIX}${id}`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { contentType: string; data: string };
    return {
      contentType: parsed.contentType || "application/octet-stream",
      bytes: base64ToBytes(parsed.data),
    };
  } catch {
    return null;
  }
}
