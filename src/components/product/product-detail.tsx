import Image from "next/image"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { Breadcrumb, BreadcrumbItem, Column, Grid, Heading, SkeletonPlaceholder, SkeletonText } from "@/components/ui/carbon"
import { Purchase, PurchaseFallback } from "@/components/product/purchase"
import { getProduct } from "@/lib/api/products"
import { formatPrice } from "@/lib/format"

export async function ProductDetail({ slug }: { slug: string }) {
  const product = await getProduct(slug)

  if (!product) notFound()

  const image = product.images[0]

  return (
    <Grid>
      <Column
        sm={4}
        md={8}
        lg={16}
      >
        <Breadcrumb className="mb-6">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem isCurrentPage>{product.name}</BreadcrumbItem>
        </Breadcrumb>
      </Column>
      <Column
        sm={4}
        md={4}
        lg={8}
      >
        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden bg-(--cds-layer-02)">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              fetchPriority="high"
              sizes="(min-width: 66rem) 50vw, 100vw"
              className="object-cover"
            />
          ) : null}
        </div>
      </Column>
      <Column
        sm={4}
        md={4}
        lg={8}
      >
        <Heading className="cds--type-productive-heading-05">{product.name}</Heading>
        <p className="cds--type-productive-heading-04 mt-4">{formatPrice(product.price, product.currency)}</p>
        <p className="cds--type-body-02 mt-6 max-w-xl">{product.description}</p>
        <Suspense fallback={<PurchaseFallback />}>
          <Purchase slug={slug} productId={product.id} />
        </Suspense>
      </Column>
    </Grid>
  )
}

// Mirrors the real layout: breadcrumb, square image, title, price, description, button.
export function ProductDetailSkeleton() {
  return (
    <Grid>
      <Column
        sm={4}
        md={8}
        lg={16}
      >
        <SkeletonText
          width="30%"
          className="mb-6"
        />
      </Column>
      <Column
        sm={4}
        md={4}
        lg={8}
      >
        <SkeletonPlaceholder className="mx-auto !aspect-square !h-auto !w-full max-w-md" />
      </Column>
      <Column
        sm={4}
        md={4}
        lg={8}
      >
        <SkeletonText
          heading
          width="70%"
        />
        <SkeletonText
          width="15%"
          className="mt-4"
        />
        <SkeletonText
          paragraph
          lineCount={3}
          className="mt-6"
        />
        <PurchaseFallback />
      </Column>
    </Grid>
  )
}
