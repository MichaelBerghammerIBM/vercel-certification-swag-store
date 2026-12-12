import "server-only";

import { env } from "@/lib/env";

export async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${env.SWAG_API_URL}${path}`, {
    headers: { "x-vercel-protection-bypass": env.SWAG_API_BYPASS_TOKEN },
  });

  if (!res.ok) {
    throw new Error(`Swag API ${path} failed with ${res.status}`);
  }

  const body = (await res.json()) as { success: boolean; data: T };
  return body.data;
}
