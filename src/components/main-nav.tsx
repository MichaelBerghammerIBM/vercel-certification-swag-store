"use client";

import { HeaderMenuItem, HeaderNavigation } from "@carbon/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
];

export function NavLinks({ active }: { active: string | null }) {
  return (
    <HeaderNavigation aria-label="Main navigation">
      {links.map(({ href, label }) => (
        <HeaderMenuItem
          key={href}
          as={Link}
          href={href}
          isCurrentPage={active === href}
        >
          {label}
        </HeaderMenuItem>
      ))}
    </HeaderNavigation>
  );
}

// usePathname() is runtime data, so this must sit in a Suspense boundary. Only the
// active highlight depends on it, the links themselves are in the static shell.
export function ActiveNavLinks() {
  return <NavLinks active={usePathname()} />;
}
