import "server-only";

import { env } from "@/lib/env";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super(`Swag API ${path} failed with ${status}`);
  }
}

export async function apiFetch<T>(
  path: string,
  headers: Record<string, string> = {},
): Promise<T> {
  const res = await fetch(`${env.SWAG_API_URL}${path}`, {
    headers: {
      "x-vercel-protection-bypass": env.SWAG_API_BYPASS_TOKEN,
      ...headers,
    },
  });

  if (!res.ok) {
    throw new ApiError(res.status, path);
  }

  const body = (await res.json()) as { success: boolean; data: T };
  return body.data;
}
