"use client";

import { Link as CarbonLink } from "@carbon/react";
import Link from "next/link";
import type { ComponentProps } from "react";

// Carbon link with client-side navigation; `as` can't be passed from a Server Component.
export function NextLink(props: Omit<ComponentProps<typeof CarbonLink>, "as">) {
  return <CarbonLink as={Link} {...props} />;
}
