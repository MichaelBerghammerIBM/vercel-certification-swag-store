"use client";

import { Column, Grid, Link as CarbonLink, Theme } from "@carbon/react";

export function Footer() {
  return (
    <Theme as="footer" theme="g100">
      <Grid className="py-8">
        <Column sm={4} md={4} lg={8}>
          <p className="cds--type-heading-02">Vercel Swag Store</p>
          <p className="cds--type-body-compact-01">
            Demo storefront built with Next.js and IBM Carbon.
          </p>
        </Column>
        <Column sm={4} md={4} lg={8}>
          <nav aria-label="Footer navigation">
            <ul>
              <li>
                <CarbonLink href="/">Home</CarbonLink>
              </li>
              <li>
                <CarbonLink href="/search">Search</CarbonLink>
              </li>
            </ul>
          </nav>
        </Column>
      </Grid>
    </Theme>
  );
}
