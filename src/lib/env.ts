import "server-only";

import { z } from "zod";

const schema = z.object({
  SWAG_API_URL: z.url(),
  SWAG_API_BYPASS_TOKEN: z.string().min(1),
});

// Server-only on purpose: never expose these with a NEXT_PUBLIC_ prefix.
export const env = schema.parse({
  SWAG_API_URL: process.env.SWAG_API_URL,
  SWAG_API_BYPASS_TOKEN: process.env.SWAG_API_BYPASS_TOKEN,
});
