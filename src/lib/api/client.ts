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

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  body?: unknown;
};

export async function apiFetch<T>(
  path: string,
  { method = "GET", headers = {}, body }: ApiOptions = {},
): Promise<T> {
  const res = await fetch(`${env.SWAG_API_URL}${path}`, {
    method,
    headers: {
      "x-vercel-protection-bypass": env.SWAG_API_BYPASS_TOKEN,
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!res.ok) {
    throw new ApiError(res.status, path);
  }

  const json = (await res.json()) as { success: boolean; data: T };
  return json.data;
}
