import { cacheLife } from "next/cache";
import Link from "next/link";

import { Column, Grid, Link as CarbonLink, Theme } from "@/components/ui/carbon";

// Cached so new Date() doesn't make the root layout dynamic under Cache Components.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <Theme as="footer" theme="g100">
      <Grid className="py-8">
        <Column sm={4} md={4} lg={8}>
          <p className="cds--type-heading-02">Vercel Swag Store</p>
          <p className="cds--type-body-compact-01">
            Demo storefront built with Next.js and IBM Carbon.
          </p>
          <p className="cds--type-helper-text-01 mt-4">
            © {year} Vercel Swag Store
          </p>
        </Column>
        <Column sm={4} md={4} lg={8}>
          <nav aria-label="Footer navigation">
            <ul>
              <li>
                <CarbonLink as={Link} href="/">
                  Home
                </CarbonLink>
              </li>
              <li>
                <CarbonLink as={Link} href="/search">
                  Search
                </CarbonLink>
              </li>
            </ul>
          </nav>
        </Column>
      </Grid>
    </Theme>
  );
}
