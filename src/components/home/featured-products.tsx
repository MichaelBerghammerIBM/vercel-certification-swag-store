import Image from "next/image";
import Link from "next/link";

import { Column, Grid, Heading } from "@/components/ui/carbon";
import { getProducts } from "@/lib/api/products";

function formatPrice(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
    cents / 100,
  );
}

export async function FeaturedProducts() {
  const products = await getProducts(6);

  return (
    <Grid className="py-8">
      <Column sm={4} md={8} lg={16}>
        <Heading className="cds--type-expressive-heading-04 mb-6">
          Featured products
        </Heading>
      </Column>
      {products.map((product) => {
        const image = product.images[0];

        return (
          <Column key={product.id} sm={4} md={4} lg={5} className="mb-8">
            <Link
              href={`/products/${product.slug}`}
              className="group block no-underline"
            >
              <div className="relative aspect-square overflow-hidden bg-[#f4f4f4]">
                {image ? (
                  <Image
                    src={image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 66rem) 31vw, (min-width: 42rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                ) : null}
              </div>
              <h3 className="cds--type-productive-heading-03 mt-4 text-[#161616] group-hover:underline">
                {product.name}
              </h3>
              <p className="cds--type-body-02 text-[#525252]">
                {formatPrice(product.price, product.currency)}
              </p>
            </Link>
          </Column>
        );
      })}
    </Grid>
  );
}
