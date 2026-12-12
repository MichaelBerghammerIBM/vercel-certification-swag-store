"use client";

import { ArrowRight, ShoppingCart } from "@carbon/icons-react";
import { Button as CarbonButton } from "@carbon/react";
import Link from "next/link";
import type { ComponentProps } from "react";

const icons = { "arrow-right": ArrowRight, "cart": ShoppingCart };

type ButtonProps = Omit<
  ComponentProps<typeof CarbonButton>,
  "as" | "renderIcon" | "href"
> & {
  // Icon is passed by name because components can't cross the server/client boundary.
  icon?: keyof typeof icons;
  href?: string;
};

// Server Components can't pass functions (as={Link}, renderIcon) to Carbon, so this wraps both.
export function Button({ icon, href, ...props }: ButtonProps) {
  const linkProps = href ? { as: Link, href } : {};
  return (
    <CarbonButton
      {...props}
      {...linkProps}
      renderIcon={icon ? icons[icon] : undefined}
    />
  );
}
