import { ProductCard } from "@/components/product/product-card";
import { Column, Grid, Heading } from "@/components/ui/carbon";
import { getFeaturedProducts } from "@/lib/api/products";

export async function FeaturedProducts() {
  const products = await getFeaturedProducts(6);

  return (
    <Grid className="py-8">
      <Column sm={4} md={8} lg={16}>
        <Heading className="cds--type-expressive-heading-04 mb-6">
          Featured products
        </Heading>
      </Column>
      {products.map((product) => (
        <Column key={product.id} sm={4} md={4} lg={5} className="mb-8">
          <ProductCard product={product} />
        </Column>
      ))}
    </Grid>
  );
}
