"use client";

import {
  Header as CarbonHeader,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuItem,
  HeaderNavigation,
  SkipToContent,
} from "@carbon/react";
import { Search, ShoppingCart } from "@carbon/icons-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

// cartBadge is a streamed Server Component slot, so the header itself stays in the static shell.
export function Header({ cartBadge }: { cartBadge: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <CarbonHeader aria-label="Swag Store">
      <SkipToContent href="#main-content" />
      <div className="app-header-inner">
        <Link
          href="/"
          className="app-header-logo"
          aria-label="Swag Store, home"
        >
          <Image
            src="/brand/logo-lockup.svg"
            alt=""
            width={248}
            height={64}
            priority
          />
        </Link>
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
          <span className="app-header-divider" aria-hidden="true" />
          <HeaderGlobalAction
            aria-label="Cart"
            tooltipAlignment="end"
            className="cart-action"
            onClick={() => router.push("/cart")}
          >
            <ShoppingCart size={20} />
            {cartBadge}
          </HeaderGlobalAction>
        </HeaderGlobalBar>
      </div>
    </CarbonHeader>
  );
}
