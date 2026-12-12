import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { ProductDetail, ProductDetailSkeleton } from "@/components/product/product-detail"
import { getProduct, listProductSlugs } from "@/lib/api/products"

// Prerenders the known products at build, unknown slugs render on demand.
export async function generateStaticParams() {
  const slugs = await listProductSlugs()
  return slugs.map((param) => ({ param }))
}

// Shares the cached getProduct(slug) entry with the page itself.
export async function generateMetadata({ params }: PageProps<"/products/[param]">): Promise<Metadata> {
  const { param: slug } = await params
  const product = await getProduct(slug)

  if (!product) notFound()

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      siteName: "Swag Store",
      type: "website",
      title: product.name,
      description: product.description,
      url: `/products/${slug}`,
      images: product.images.slice(0, 1).map((url) => ({ url, alt: product.name })),
    },
    twitter: {
      card: product.images.length > 0 ? "summary_large_image" : "summary",
      title: product.name,
      description: product.description,
      images: product.images.slice(0, 1),
    },
  }
}

export default function ProductPage({ params }: PageProps<"/products/[param]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <Product params={params} />
    </Suspense>
  )
}

async function Product({ params }: { params: PageProps<"/products/[param]">["params"] }) {
  const { param: slug } = await params

  return <ProductDetail slug={slug} />
}
