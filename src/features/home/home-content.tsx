"use client";

import { Button, Column, Grid, Heading, Tile } from "@carbon/react";
import { ArrowRight } from "@carbon/icons-react";
import Link from "next/link";

export function HomeContent() {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <Tile>
          <Heading className="cds--type-expressive-heading-05">
            Vercel Swag Store
          </Heading>
          <p className="cds--type-body-02 mt-4 mb-6">
            Shirts, stickers and more for people who ship.
          </p>
          <Button as={Link} href="/search" renderIcon={ArrowRight}>
            Browse all swag
          </Button>
        </Tile>
      </Column>
    </Grid>
  );
}
