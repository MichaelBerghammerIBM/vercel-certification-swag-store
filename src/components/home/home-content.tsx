import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Column, Grid, Heading } from "@/components/ui/carbon";
import { FeaturedProducts } from "@/components/home/featured-products";

export function HomeContent() {
  return (
    <>
      <Grid>
        <Column
          sm={4}
          md={8}
          lg={8}
          className="flex flex-col justify-center py-8"
        >
          <p className="cds--type-label-02 mb-4 uppercase">Vercel Swag Store</p>
          <Heading className="cds--type-expressive-heading-05 lg:text-6xl">
            Gear for people who ship.
          </Heading>
          <p className="cds--type-body-02 mt-6 mb-8 max-w-xl">
            Shirts, stickers and desk essentials, packed up and sent to your
            door. Find your next favourite piece in seconds.
          </p>
          <div>
            <Button href="/search" icon="arrow-right">
              Browse all swag
            </Button>
          </div>
        </Column>
        <Column
          sm={4}
          md={8}
          lg={8}
          className="flex items-center justify-center"
        >
          <Image
            src="/brand/hero.svg"
            alt="An open box with store items floating out of it"
            width={1200}
            height={900}
            priority
            className="h-auto w-full"
          />
        </Column>
      </Grid>
      <FeaturedProducts />
    </>
  );
}
