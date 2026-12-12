import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { CartContents } from "@/components/cart/cart-contents";
import { CartOverlay } from "@/components/cart/cart-overlay";
import { CartBadge } from "@/components/cart-badge";
import { ActiveNavLinks, NavLinks } from "@/components/main-nav";
import {
  CarbonHeader,
  HeaderGlobalBar,
  SkipToContent,
} from "@/components/ui/carbon";
import { Search } from "@/components/ui/icons";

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
          <CartOverlay
            badge={
              <Suspense fallback={null}>
                <CartBadge />
              </Suspense>
            }
          >
            <Suspense
              fallback={
                <p className="cds--type-body-01 px-6 py-6">Loading cart…</p>
              }
            >
              <CartContents />
            </Suspense>
          </CartOverlay>
        </HeaderGlobalBar>
      </div>
    </CarbonHeader>
  );
}
