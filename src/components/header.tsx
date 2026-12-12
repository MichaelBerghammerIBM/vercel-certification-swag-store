"use client";

import {
  Header as CarbonHeader,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  SkipToContent,
} from "@carbon/react";
import { Search } from "@carbon/icons-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <CarbonHeader aria-label="Swag Store">
      <SkipToContent href="#main-content" />
      <div className="app-header-inner">
        <HeaderName as={Link} href="/" prefix="Vercel">
          Swag Store
        </HeaderName>
        <HeaderNavigation aria-label="Main navigation">
          <HeaderMenuItem as={Link} href="/" isCurrentPage={pathname === "/"}>
            Home
          </HeaderMenuItem>
          <HeaderMenuItem
            as={Link}
            href="/search"
            isCurrentPage={pathname === "/search"}
          >
            Search
          </HeaderMenuItem>
        </HeaderNavigation>
        <HeaderGlobalBar>
          <HeaderGlobalAction
            aria-label="Search"
            tooltipAlignment="end"
            onClick={() => router.push("/search")}
          >
            <Search size={20} />
          </HeaderGlobalAction>
        </HeaderGlobalBar>
      </div>
    </CarbonHeader>
  );
}
