import { Suspense } from "react";

import {
  ProductDetail,
  ProductDetailSkeleton,
} from "@/features/product/product-detail";

export default function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({
  params,
}: {
  params: PageProps<"/products/[slug]">["params"];
}) {
  const { slug } = await params;

  return <ProductDetail slug={slug} />;
}
