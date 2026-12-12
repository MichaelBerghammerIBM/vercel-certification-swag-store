import {
  Breadcrumb,
  BreadcrumbItem,
  Column,
  Grid,
  Heading,
  SkeletonText,
} from "@/components/ui/carbon";
import { Button } from "@/components/ui/button";
import { Image as ImageIcon } from "@/components/ui/icons";

export function ProductDetail({ slug }: { slug: string }) {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <Breadcrumb className="mb-6">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem href="/search">Search</BreadcrumbItem>
          <BreadcrumbItem isCurrentPage>{slug}</BreadcrumbItem>
        </Breadcrumb>
      </Column>
      <Column sm={4} md={4} lg={8}>
        <div
          className="flex aspect-square items-center justify-center bg-(--cds-layer-02)"
          role="img"
          aria-label="Product image placeholder"
        >
          <ImageIcon size={64} />
        </div>
      </Column>
      <Column sm={4} md={4} lg={8}>
        <Heading className="cds--type-productive-heading-05">{slug}</Heading>
        <p className="cds--type-body-02 mt-4 mb-6">
          Product details will appear here.
        </p>
        <Button type="button" icon="cart">
          Add to cart
        </Button>
      </Column>
    </Grid>
  );
}

export function ProductDetailSkeleton() {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <SkeletonText heading width="40%" />
        <SkeletonText paragraph lineCount={3} />
      </Column>
    </Grid>
  );
}
