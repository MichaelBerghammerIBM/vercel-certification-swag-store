import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { CartBadge } from "@/components/cart-badge";
import { ActiveNavLinks, NavLinks } from "@/components/main-nav";
import {
  CarbonHeader,
  HeaderGlobalBar,
  SkipToContent,
} from "@/components/ui/carbon";
import { Search, ShoppingCart } from "@/components/ui/icons";

// Server Component: logo, nav links and action icons are all prerendered in the static shell.
// Only the active-link highlight and the cart count stream in.
export function Header() {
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
        <Suspense fallback={<NavLinks active={null} />}>
          <ActiveNavLinks />
        </Suspense>
        <HeaderGlobalBar>
          <Link href="/search" className="cds--header__action" aria-label="Search">
            <Search size={20} />
          </Link>
          <span className="app-header-divider" aria-hidden="true" />
          <Link
            href="/cart"
            className="cds--header__action cart-action"
            aria-label="Cart"
          >
            <ShoppingCart size={20} />
            <Suspense fallback={null}>
              <CartBadge />
            </Suspense>
          </Link>
        </HeaderGlobalBar>
      </div>
    </CarbonHeader>
  );
}
